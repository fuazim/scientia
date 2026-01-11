<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Tab {
		id: string;
		label: string;
		disabled?: boolean;
	}

	interface TabsProps {
		tabs: Tab[];
		activeTab?: string;
		onchange?: (tabId: string) => void;
		children: Snippet<[string]>;
		class?: string;
	}

	let {
		tabs,
		activeTab = $bindable(tabs[0]?.id ?? ''),
		onchange,
		children,
		class: className = ''
	}: TabsProps = $props();

	function handleTabClick(tabId: string) {
		activeTab = tabId;
		onchange?.(tabId);
	}
</script>

<div class={className}>
	<!-- Tab List -->
	<div class="flex gap-8 border-b border-neutral-200" role="tablist">
		{#each tabs as tab}
			<button
				role="tab"
				aria-selected={activeTab === tab.id}
				aria-controls="panel-{tab.id}"
				disabled={tab.disabled}
				onclick={() => handleTabClick(tab.id)}
				class="
					relative py-4 text-sm font-medium tracking-wide uppercase
					transition-colors duration-300
					{activeTab === tab.id ? 'text-neutral-950' : 'text-neutral-400 hover:text-neutral-700'}
					disabled:cursor-not-allowed disabled:opacity-50
				"
			>
				{tab.label}

				<!-- Active Indicator -->
				{#if activeTab === tab.id}
					<span class="absolute right-0 bottom-0 left-0 h-0.5 bg-neutral-950"></span>
				{/if}
			</button>
		{/each}
	</div>

	<!-- Tab Panel -->
	<div id="panel-{activeTab}" role="tabpanel" aria-labelledby={activeTab} class="pt-6">
		{@render children(activeTab)}
	</div>
</div>
