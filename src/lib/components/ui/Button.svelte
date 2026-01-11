<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLButtonAttributes, HTMLAnchorAttributes } from 'svelte/elements';

	type ButtonVariant = 'primary' | 'secondary' | 'accent' | 'ghost';
	type ButtonSize = 'sm' | 'md' | 'lg';

	interface ButtonProps {
		variant?: ButtonVariant;
		size?: ButtonSize;
		href?: string;
		loading?: boolean;
		fullWidth?: boolean;
		children: Snippet;
		class?: string;
	}

	type Props = ButtonProps & (HTMLButtonAttributes | HTMLAnchorAttributes);

	let {
		variant = 'primary',
		size = 'md',
		href,
		loading = false,
		fullWidth = false,
		children,
		class: className = '',
		...restProps
	}: Props = $props();

	const sizeClasses: Record<ButtonSize, string> = {
		sm: 'py-2 px-4 text-xs',
		md: 'py-3.5 px-8 text-sm',
		lg: 'py-4 px-10 text-base'
	};

	const variantClasses: Record<ButtonVariant, string> = {
		primary: 'bg-neutral-950 text-neutral-50 hover:bg-neutral-800',
		secondary: 'bg-transparent text-neutral-950 border-b border-neutral-950 hover:text-accent-600 hover:border-accent-600 px-0',
		accent: 'bg-accent-500 text-neutral-950 hover:bg-accent-400',
		ghost: 'bg-transparent text-neutral-700 hover:bg-neutral-100 hover:text-neutral-950'
	};

	const baseClasses = `
		inline-flex items-center justify-center gap-2
		font-medium tracking-widest uppercase
		transition-all duration-300 ease-out
		disabled:opacity-50 disabled:cursor-not-allowed
		focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500
	`;

	let computedClass = $derived(
		`${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${fullWidth ? 'w-full' : ''} ${className}`.trim()
	);
</script>

{#if href}
	<a {href} class={computedClass} {...restProps as HTMLAnchorAttributes}>
		{#if loading}
			<span class="animate-spin w-4 h-4 border-2 border-current border-t-transparent rounded-full"></span>
		{/if}
		{@render children()}
	</a>
{:else}
	<button class={computedClass} disabled={loading || (restProps as HTMLButtonAttributes).disabled} {...restProps as HTMLButtonAttributes}>
		{#if loading}
			<span class="animate-spin w-4 h-4 border-2 border-current border-t-transparent rounded-full"></span>
		{/if}
		{@render children()}
	</button>
{/if}
