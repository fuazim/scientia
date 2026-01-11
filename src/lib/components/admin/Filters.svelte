<script lang="ts">
	import Button from '$lib/components/ui/Button.svelte';
	import Input from '$lib/components/ui/Input.svelte';
	import Select from '$lib/components/ui/Select.svelte';

	interface FilterOption {
		value: string;
		label: string;
	}

	interface Filter {
		type: 'text' | 'select' | 'date';
		key: string;
		label: string;
		placeholder?: string;
		options?: FilterOption[];
	}

	interface FiltersProps {
		filters: Filter[];
		values: Record<string, string>;
		onFilter?: (values: Record<string, string>) => void;
		onReset?: () => void;
	}

	let { filters, values = $bindable({}), onFilter, onReset }: FiltersProps = $props();

	function handleFilter() {
		onFilter?.(values);
	}

	function handleReset() {
		for (const filter of filters) {
			values[filter.key] = '';
		}
		onReset?.();
	}
</script>

<div class="bg-neutral-50 p-4 md:p-6">
	<div class="flex flex-wrap items-end gap-4">
		{#each filters as filter}
			<div class="min-w-48 flex-1">
				{#if filter.type === 'text'}
					<Input
						bind:value={values[filter.key]}
						label={filter.label}
						placeholder={filter.placeholder}
					/>
				{:else if filter.type === 'select' && filter.options}
					<Select
						bind:value={values[filter.key]}
						label={filter.label}
						options={filter.options}
						placeholder={filter.placeholder ?? 'All'}
					/>
				{:else if filter.type === 'date'}
					<Input type="date" bind:value={values[filter.key]} label={filter.label} />
				{/if}
			</div>
		{/each}

		<div class="flex items-center gap-2">
			<Button onclick={handleFilter} variant="primary" size="sm">Apply</Button>
			<Button onclick={handleReset} variant="ghost" size="sm">Reset</Button>
		</div>
	</div>
</div>
