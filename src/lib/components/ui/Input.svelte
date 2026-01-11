<script lang="ts">
	import type { HTMLInputAttributes, HTMLTextareaAttributes } from 'svelte/elements';

	type InputType = 'text' | 'email' | 'password' | 'tel' | 'number' | 'date' | 'textarea';

	interface InputProps {
		type?: InputType;
		label?: string;
		error?: string;
		hint?: string;
		value?: string | number;
		id?: string;
		class?: string;
	}

	type Props = InputProps & (HTMLInputAttributes | HTMLTextareaAttributes);

	let {
		type = 'text',
		label,
		error,
		hint,
		value = $bindable(''),
		id,
		class: className = '',
		...restProps
	}: Props = $props();

	// Generate unique ID if not provided - use a stable random string
	const randomId = `input-${Math.random().toString(36).substr(2, 9)}`;
	const inputId = $derived(id ?? randomId);

	const inputClasses = `
		w-full py-4 px-0
		text-base text-neutral-900
		bg-transparent
		border-0 border-b border-neutral-300
		placeholder:text-neutral-400
		focus:border-neutral-900 focus:ring-0
		disabled:opacity-50 disabled:cursor-not-allowed
		transition-colors duration-300
	`;
</script>

<div class="flex flex-col gap-1.5 {className}">
	{#if label}
		<label for={inputId} class="text-xs font-medium tracking-widest text-neutral-500 uppercase">
			{label}
		</label>
	{/if}

	{#if type === 'textarea'}
		<textarea
			id={inputId}
			bind:value
			class="{inputClasses} min-h-32 resize-y"
			{...restProps as HTMLTextareaAttributes}
		></textarea>
	{:else}
		<input
			id={inputId}
			{type}
			bind:value
			class={inputClasses}
			{...restProps as HTMLInputAttributes}
		/>
	{/if}

	{#if error}
		<span class="text-sm text-error">{error}</span>
	{:else if hint}
		<span class="text-sm text-neutral-400">{hint}</span>
	{/if}
</div>
