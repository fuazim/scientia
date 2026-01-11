<script lang="ts" generics="T">
	import type { Snippet } from 'svelte';

	interface Column<T> {
		key: keyof T | string;
		label: string;
		align?: 'left' | 'center' | 'right';
		width?: string;
		render?: Snippet<[T]>;
	}

	interface TableProps<T> {
		columns: Column<T>[];
		data: T[];
		emptyMessage?: string;
		loading?: boolean;
		striped?: boolean;
		class?: string;
	}

	let {
		columns,
		data,
		emptyMessage = 'No data available',
		loading = false,
		striped = false,
		class: className = ''
	}: TableProps<T> = $props();

	const alignClasses = {
		left: 'text-left',
		center: 'text-center',
		right: 'text-right'
	};

	function getCellValue(item: T, key: string): unknown {
		return key.split('.').reduce((obj: unknown, k) => {
			if (obj && typeof obj === 'object' && k in obj) {
				return (obj as Record<string, unknown>)[k];
			}
			return undefined;
		}, item);
	}
</script>

<div class="w-full overflow-x-auto {className}">
	<table class="w-full">
		<thead>
			<tr class="border-b border-neutral-200">
				{#each columns as column}
					<th
						class="px-4 py-4 text-xs font-medium tracking-widest text-neutral-500 uppercase first:pl-0 last:pr-0 {alignClasses[
							column.align ?? 'left'
						]}"
						style={column.width ? `width: ${column.width}` : ''}
					>
						{column.label}
					</th>
				{/each}
			</tr>
		</thead>

		<tbody>
			{#if loading}
				<tr>
					<td colspan={columns.length} class="py-12 text-center">
						<div class="flex items-center justify-center gap-2 text-neutral-400">
							<span
								class="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
							></span>
							<span>Loading...</span>
						</div>
					</td>
				</tr>
			{:else if data.length === 0}
				<tr>
					<td colspan={columns.length} class="py-12 text-center text-neutral-400">
						{emptyMessage}
					</td>
				</tr>
			{:else}
				{#each data as item, index}
					<tr
						class="border-b border-neutral-100 {striped && index % 2 === 1
							? 'bg-neutral-50'
							: ''} transition-colors hover:bg-neutral-50"
					>
						{#each columns as column}
							<td
								class="px-4 py-4 text-sm text-neutral-700 first:pl-0 last:pr-0 {alignClasses[
									column.align ?? 'left'
								]}"
							>
								{#if column.render}
									{@render column.render(item)}
								{:else}
									{getCellValue(item, column.key as string) ?? '—'}
								{/if}
							</td>
						{/each}
					</tr>
				{/each}
			{/if}
		</tbody>
	</table>
</div>
