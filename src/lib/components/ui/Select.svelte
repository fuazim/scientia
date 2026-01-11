<script lang="ts">
	import type { HTMLSelectAttributes } from 'svelte/elements';

	interface Option {
		value: string | number;
		label: string;
		disabled?: boolean;
	}

	interface SelectProps {
		label?: string;
		options: Option[];
		placeholder?: string;
		error?: string;
		value?: string | number;
		id?: string;
		class?: string;
	}

	type Props = SelectProps & HTMLSelectAttributes;

	let {
		label,
		options,
		placeholder = 'Select an option',
		error,
		value = $bindable(''),
		id,
		class: className = '',
		...restProps
	}: Props = $props();

	// Generate unique ID if not provided - use a stable random string
	const randomId = `select-${Math.random().toString(36).substr(2, 9)}`;
	const selectId = $derived(id ?? randomId);

	const selectClasses = `
		w-full py-4 px-0
		text-base text-neutral-900
		bg-transparent
		border-0 border-b border-neutral-300
		focus:border-neutral-900 focus:ring-0
		disabled:opacity-50 disabled:cursor-not-allowed
		transition-colors duration-300
		cursor-pointer
		appearance-none
	`;
</script>

<div class="relative flex flex-col gap-1.5 {className}">
	{#if label}
		<label for={selectId} class="text-xs font-medium tracking-widest text-neutral-500 uppercase">
			{label}
		</label>
	{/if}

	<div class="relative">
		<select id={selectId} bind:value class={selectClasses} {...restProps}>
			<option value="" disabled class="text-neutral-400">{placeholder}</option>
			{#each options as option}
				<option value={option.value} disabled={option.disabled}>
					{option.label}
				</option>
			{/each}
		</select>

		<!-- Custom Arrow -->
		<div class="pointer-events-none absolute top-1/2 right-0 -translate-y-1/2 text-neutral-400">
			<svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
				<path
					stroke-linecap="round"
					stroke-linejoin="round"
					stroke-width="1.5"
					d="M19 9l-7 7-7-7"
				/>
			</svg>
		</div>
	</div>

	{#if error}
		<span class="text-sm text-error">{error}</span>
	{/if}
</div>
