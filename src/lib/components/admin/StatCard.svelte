<script lang="ts">
	type StatTrend = 'up' | 'down' | 'neutral';

	interface StatCardProps {
		label: string;
		value: string | number;
		trend?: StatTrend;
		trendValue?: string;
		icon?: string;
		href?: string;
	}

	let { label, value, trend = 'neutral', trendValue, icon, href }: StatCardProps = $props();

	const trendColors = {
		up: 'text-[oklch(0.45_0.15_145)]',
		down: 'text-[oklch(0.50_0.20_25)]',
		neutral: 'text-neutral-500'
	};

	const trendIcons = {
		up: 'M5 10l7-7m0 0l7 7m-7-7v18',
		down: 'M19 14l-7 7m0 0l-7-7m7 7V3',
		neutral: 'M5 12h14'
	};
</script>

{#if href}
	<a {href} class="group block bg-neutral-50 p-6 transition-colors hover:bg-neutral-100">
		<div class="flex items-start justify-between">
			<div>
				<p class="mb-2 text-xs font-medium tracking-wider text-neutral-500 uppercase">
					{label}
				</p>
				<p class="font-display text-2xl font-medium text-neutral-950 md:text-3xl">
					{value}
				</p>

				{#if trendValue}
					<div class="mt-3 flex items-center gap-1.5 {trendColors[trend]}">
						<svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d={trendIcons[trend]}
							/>
						</svg>
						<span class="text-sm font-medium">{trendValue}</span>
					</div>
				{/if}
			</div>

			{#if icon}
				<div
					class="flex h-12 w-12 items-center justify-center bg-neutral-100 text-neutral-500 transition-colors group-hover:bg-accent-100 group-hover:text-accent-700"
				>
					<svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d={icon} />
					</svg>
				</div>
			{/if}
		</div>
	</a>
{:else}
	<div class="bg-neutral-50 p-6">
		<div class="flex items-start justify-between">
			<div>
				<p class="mb-2 text-xs font-medium tracking-wider text-neutral-500 uppercase">
					{label}
				</p>
				<p class="font-display text-2xl font-medium text-neutral-950 md:text-3xl">
					{value}
				</p>

				{#if trendValue}
					<div class="mt-3 flex items-center gap-1.5 {trendColors[trend]}">
						<svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d={trendIcons[trend]}
							/>
						</svg>
						<span class="text-sm font-medium">{trendValue}</span>
					</div>
				{/if}
			</div>

			{#if icon}
				<div class="flex h-12 w-12 items-center justify-center bg-neutral-100 text-neutral-500">
					<svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d={icon} />
					</svg>
				</div>
			{/if}
		</div>
	</div>
{/if}
