<script lang="ts">
	import type { Snippet } from 'svelte';

	interface DropdownItemProps {
		href?: string;
		disabled?: boolean;
		destructive?: boolean;
		onclick?: () => void;
		children: Snippet;
		class?: string;
	}

	let {
		href,
		disabled = false,
		destructive = false,
		onclick,
		children,
		class: className = ''
	}: DropdownItemProps = $props();

	const baseClasses = `
		flex items-center gap-3 w-full px-4 py-2.5 text-left text-sm
		transition-colors duration-200
		disabled:opacity-50 disabled:cursor-not-allowed
	`;

	let colorClasses = $derived(() => {
		return destructive ? 'text-error hover:bg-red-50' : 'text-neutral-700 hover:bg-neutral-50';
	});
</script>

{#if href}
	<a {href} class="{baseClasses} {colorClasses()} {className}" role="menuitem">
		{@render children()}
	</a>
{:else}
	<button {onclick} {disabled} class="{baseClasses} {colorClasses()} {className}" role="menuitem">
		{@render children()}
	</button>
{/if}
