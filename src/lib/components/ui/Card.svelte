<script lang="ts">
	import type { Snippet } from 'svelte';

	type CardVariant = 'default' | 'elevated' | 'outlined' | 'image';

	interface CardProps {
		variant?: CardVariant;
		href?: string;
		padding?: 'none' | 'sm' | 'md' | 'lg';
		hoverable?: boolean;
		children: Snippet;
		class?: string;
	}

	let {
		variant = 'default',
		href,
		padding = 'md',
		hoverable = false,
		children,
		class: className = ''
	}: CardProps = $props();

	const paddingClasses = {
		none: '',
		sm: 'p-4',
		md: 'p-6 md:p-8',
		lg: 'p-8 md:p-12'
	};

	const variantClasses = {
		default: 'bg-neutral-50',
		elevated: 'bg-white',
		outlined: 'bg-transparent border-b border-neutral-200',
		image: 'bg-neutral-100 overflow-hidden'
	};

	let computedClass = $derived(() => {
		const hoverClasses = hoverable
			? 'hover:bg-neutral-100 cursor-pointer transition-colors duration-300'
			: '';
		return `block ${variantClasses[variant]} ${paddingClasses[padding]} ${hoverClasses} ${className}`.trim();
	});
</script>

{#if href}
	<a {href} class={computedClass()}>
		{@render children()}
	</a>
{:else}
	<div class={computedClass()}>
		{@render children()}
	</div>
{/if}
