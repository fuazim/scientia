<script lang="ts">
	interface PaginationProps {
		currentPage: number;
		totalPages: number;
		siblingCount?: number;
		onPageChange?: (page: number) => void;
		class?: string;
	}

	let {
		currentPage = $bindable(1),
		totalPages,
		siblingCount = 1,
		onPageChange,
		class: className = ''
	}: PaginationProps = $props();

	function getPageNumbers(): (number | 'ellipsis')[] {
		const pages: (number | 'ellipsis')[] = [];
		const leftSiblingIndex = Math.max(currentPage - siblingCount, 1);
		const rightSiblingIndex = Math.min(currentPage + siblingCount, totalPages);

		const shouldShowLeftEllipsis = leftSiblingIndex > 2;
		const shouldShowRightEllipsis = rightSiblingIndex < totalPages - 1;

		if (!shouldShowLeftEllipsis && shouldShowRightEllipsis) {
			const leftItemCount = 3 + 2 * siblingCount;
			for (let i = 1; i <= Math.min(leftItemCount, totalPages); i++) {
				pages.push(i);
			}
			if (totalPages > leftItemCount) {
				pages.push('ellipsis');
				pages.push(totalPages);
			}
		} else if (shouldShowLeftEllipsis && !shouldShowRightEllipsis) {
			pages.push(1);
			pages.push('ellipsis');
			const rightItemCount = 3 + 2 * siblingCount;
			for (let i = totalPages - rightItemCount + 1; i <= totalPages; i++) {
				if (i > 1) pages.push(i);
			}
		} else if (shouldShowLeftEllipsis && shouldShowRightEllipsis) {
			pages.push(1);
			pages.push('ellipsis');
			for (let i = leftSiblingIndex; i <= rightSiblingIndex; i++) {
				pages.push(i);
			}
			pages.push('ellipsis');
			pages.push(totalPages);
		} else {
			for (let i = 1; i <= totalPages; i++) {
				pages.push(i);
			}
		}

		return pages;
	}

	function goToPage(page: number) {
		if (page >= 1 && page <= totalPages && page !== currentPage) {
			currentPage = page;
			onPageChange?.(page);
		}
	}

	let pageNumbers = $derived(getPageNumbers());
</script>

{#if totalPages > 1}
	<nav class="flex items-center justify-center gap-1 {className}" aria-label="Pagination">
		<!-- Previous -->
		<button
			onclick={() => goToPage(currentPage - 1)}
			disabled={currentPage === 1}
			class="p-2 text-neutral-400 transition-colors hover:text-neutral-900 disabled:cursor-not-allowed disabled:opacity-30"
			aria-label="Previous page"
		>
			<svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
				<path
					stroke-linecap="round"
					stroke-linejoin="round"
					stroke-width="1.5"
					d="M15 19l-7-7 7-7"
				/>
			</svg>
		</button>

		<!-- Page Numbers -->
		{#each pageNumbers as page, i}
			{#if page === 'ellipsis'}
				<span class="px-2 text-neutral-400">…</span>
			{:else}
				<button
					onclick={() => goToPage(page)}
					class="
						h-10 min-w-10 text-sm font-medium transition-colors
						{currentPage === page
						? 'bg-neutral-950 text-neutral-50'
						: 'text-neutral-500 hover:text-neutral-900'}
					"
					aria-current={currentPage === page ? 'page' : undefined}
				>
					{page}
				</button>
			{/if}
		{/each}

		<!-- Next -->
		<button
			onclick={() => goToPage(currentPage + 1)}
			disabled={currentPage === totalPages}
			class="p-2 text-neutral-400 transition-colors hover:text-neutral-900 disabled:cursor-not-allowed disabled:opacity-30"
			aria-label="Next page"
		>
			<svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
				<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 5l7 7-7 7" />
			</svg>
		</button>
	</nav>
{/if}
