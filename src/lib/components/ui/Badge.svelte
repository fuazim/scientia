<script lang="ts">
	import type { Snippet } from 'svelte';

	type BadgeVariant = 'default' | 'success' | 'warning' | 'error' | 'accent' | 'outline';
	type BadgeSize = 'sm' | 'md';

	interface BadgeProps {
		variant?: BadgeVariant;
		size?: BadgeSize;
		children: Snippet;
		class?: string;
	}

	let { variant = 'default', size = 'md', children, class: className = '' }: BadgeProps = $props();

	const sizeClasses = {
		sm: 'px-2 py-0.5 text-[0.625rem]',
		md: 'px-3 py-1 text-xs'
	};

	const variantClasses = {
		default: 'bg-neutral-100 text-neutral-600',
		success: 'bg-[oklch(0.95_0.05_145)] text-[oklch(0.35_0.15_145)]',
		warning: 'bg-[oklch(0.95_0.05_85)] text-[oklch(0.45_0.15_85)]',
		error: 'bg-[oklch(0.95_0.05_25)] text-[oklch(0.45_0.20_25)]',
		accent: 'bg-accent-100 text-accent-700',
		outline: 'bg-transparent text-neutral-600 ring-1 ring-inset ring-neutral-300'
	};

	let computedClass = $derived(
		`inline-flex items-center font-semibold tracking-wider uppercase ${sizeClasses[size]} ${variantClasses[variant]} ${className}`.trim()
	);
</script>

<span class={computedClass}>
	{@render children()}
</span>
