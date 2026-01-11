<script lang="ts">
	import type { Snippet } from 'svelte';

	type ModalSize = 'sm' | 'md' | 'lg' | 'xl' | 'full';

	interface ModalProps {
		open: boolean;
		size?: ModalSize;
		title?: string;
		closable?: boolean;
		onclose?: () => void;
		children: Snippet;
		footer?: Snippet;
	}

	let {
		open = $bindable(false),
		size = 'md',
		title,
		closable = true,
		onclose,
		children,
		footer
	}: ModalProps = $props();

	const sizeClasses = {
		sm: 'max-w-sm',
		md: 'max-w-lg',
		lg: 'max-w-2xl',
		xl: 'max-w-4xl',
		full: 'max-w-full mx-4'
	};

	function handleClose() {
		if (closable) {
			open = false;
			onclose?.();
		}
	}

	function handleBackdropClick(e: MouseEvent) {
		if (e.target === e.currentTarget) {
			handleClose();
		}
	}

	function handleBackdropKeydown(e: KeyboardEvent) {
		if (e.key === 'Enter' || e.key === ' ') {
			handleClose();
		}
	}

	function handleKeydown(e: KeyboardEvent) {
		if (e.key === 'Escape' && closable) {
			handleClose();
		}
	}
</script>

<svelte:window onkeydown={handleKeydown} />

{#if open}
	<!-- Backdrop -->
	<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
	<div
		class="fixed inset-0 z-50 flex items-center justify-center bg-neutral-950/60 p-4 backdrop-blur-sm"
		onclick={handleBackdropClick}
		onkeydown={handleBackdropKeydown}
		role="dialog"
		aria-modal="true"
		aria-labelledby={title ? 'modal-title' : undefined}
		tabindex="-1"
	>
		<!-- Modal Content -->
		<div
			class="w-full {sizeClasses[
				size
			]} animate-in fade-in zoom-in-95 flex max-h-[90vh] flex-col bg-neutral-50 duration-300"
			role="document"
		>
			<!-- Header -->
			{#if title || closable}
				<div class="flex items-center justify-between p-6 md:p-8">
					{#if title}
						<h2 id="modal-title" class="text-display-sm text-neutral-950">
							{title}
						</h2>
					{:else}
						<div></div>
					{/if}

					{#if closable}
						<button
							onclick={handleClose}
							class="p-2 text-neutral-400 transition-colors hover:text-neutral-900"
							aria-label="Close modal"
						>
							<svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path
									stroke-linecap="round"
									stroke-linejoin="round"
									stroke-width="1.5"
									d="M6 18L18 6M6 6l12 12"
								/>
							</svg>
						</button>
					{/if}
				</div>
			{/if}

			<!-- Body -->
			<div class="flex-1 overflow-y-auto px-6 pb-6 md:px-8 md:pb-8">
				{@render children()}
			</div>

			<!-- Footer -->
			{#if footer}
				<div class="p-6 pt-0 md:p-8">
					{@render footer()}
				</div>
			{/if}
		</div>
	</div>
{/if}
