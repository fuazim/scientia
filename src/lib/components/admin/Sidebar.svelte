<script lang="ts">
	import { page } from '$app/stores';

	interface NavItem {
		label: string;
		href: string;
		icon: string;
	}

	const navItems: NavItem[] = [
		{
			label: 'Overview',
			href: '/admin/overview',
			icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6'
		},
		{
			label: 'Bookings',
			href: '/admin/bookings',
			icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z'
		},
		{
			label: 'Rooms',
			href: '/admin/rooms',
			icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4'
		},
		{
			label: 'Rates',
			href: '/admin/rates',
			icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z'
		},
		{
			label: 'Availability',
			href: '/admin/availability',
			icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4'
		},
		{
			label: 'Blog',
			href: '/admin/blog',
			icon: 'M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z'
		},
		{
			label: 'Media',
			href: '/admin/media',
			icon: 'M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z'
		},
		{
			label: 'Settings',
			href: '/admin/settings',
			icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z'
		}
	];

	let currentPath = $derived($page.url.pathname);

	let { collapsed = false }: { collapsed?: boolean } = $props();
</script>

<aside
	class="flex h-screen flex-col bg-neutral-950 text-neutral-300 {collapsed
		? 'w-20'
		: 'w-64'} transition-all duration-300"
>
	<!-- Logo -->
	<div class="flex h-16 items-center border-b border-neutral-800 px-6">
		<a href="/admin/overview" class="flex items-center gap-3">
			<div
				class="flex h-8 w-8 items-center justify-center bg-accent-500 font-display text-lg font-bold text-neutral-950"
			>
				S
			</div>
			{#if !collapsed}
				<span class="font-display font-medium text-neutral-50">Scientia</span>
			{/if}
		</a>
	</div>

	<!-- Navigation -->
	<nav class="flex-1 overflow-y-auto py-6">
		<ul class="space-y-1 px-3">
			{#each navItems as item}
				{@const isActive = currentPath === item.href || currentPath.startsWith(item.href + '/')}
				<li>
					<a
						href={item.href}
						class="
							flex items-center gap-3 rounded-none px-3 py-2.5 text-sm font-medium
							transition-colors duration-200
							{isActive
							? 'bg-neutral-800 text-neutral-50'
							: 'text-neutral-400 hover:bg-neutral-900 hover:text-neutral-50'}
						"
					>
						<svg
							class="h-5 w-5 flex-shrink-0"
							fill="none"
							stroke="currentColor"
							viewBox="0 0 24 24"
						>
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="1.5"
								d={item.icon}
							/>
						</svg>
						{#if !collapsed}
							<span>{item.label}</span>
						{/if}
					</a>
				</li>
			{/each}
		</ul>
	</nav>

	<!-- Bottom Section -->
	<div class="border-t border-neutral-800 p-4">
		<a
			href="/"
			target="_blank"
			class="flex items-center gap-3 px-3 py-2.5 text-sm text-neutral-400 transition-colors hover:text-neutral-50"
		>
			<svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
				<path
					stroke-linecap="round"
					stroke-linejoin="round"
					stroke-width="1.5"
					d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
				/>
			</svg>
			{#if !collapsed}
				<span>View Website</span>
			{/if}
		</a>
	</div>
</aside>
