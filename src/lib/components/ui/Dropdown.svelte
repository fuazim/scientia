<script lang="ts">
	import type { Snippet } from 'svelte';

	type DropdownAlign = 'left' | 'right';

	interface DropdownProps {
		align?: DropdownAlign;
		trigger: Snippet;
		children: Snippet;
		class?: string;
	}

	let { align = 'left', trigger, children, class: className = '' }: DropdownProps = $props();

	let open = $state(false);

	function handleClickOutside(event: MouseEvent) {
		const target = event.target as HTMLElement;
		if (!target.closest('.dropdown-container')) {
			open = false;
		}
	}

	function handleKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape') {
			open = false;
		}
	}

	$effect(() => {
		if (open) {
			document.addEventListener('click', handleClickOutside);
			document.addEventListener('keydown', handleKeydown);
		}
		return () => {
			document.removeEventListener('click', handleClickOutside);
			document.removeEventListener('keydown', handleKeydown);
		};
	});

	const alignClasses = {
		left: 'left-0',
		right: 'right-0'
	};
</script>

<div class="dropdown-container relative inline-block {className}">
	<!-- Trigger -->
	<button
		onclick={() => (open = !open)}
		class="inline-flex items-center gap-2"
		aria-expanded={open}
		aria-haspopup="true"
	>
		{@render trigger()}
	</button>

	<!-- Dropdown Menu -->
	{#if open}
		<div
			class="
				absolute z-40 mt-2 min-w-48 bg-white py-2
				{alignClasses[align]}
				animate-in fade-in slide-in-from-top-2 duration-200
			"
			role="menu"
		>
			{@render children()}
		</div>
	{/if}
</div>
