<script lang="ts">
	import Dropdown from '$lib/components/ui/Dropdown.svelte';
	import DropdownItem from '$lib/components/ui/DropdownItem.svelte';

	interface TopbarProps {
		title?: string;
		user?: {
			name: string;
			email: string;
			avatar?: string;
		};
	}

	let {
		title = 'Dashboard',
		user = { name: 'Admin', email: 'admin@scientiahotel.com' }
	}: TopbarProps = $props();
</script>

<header class="flex h-16 items-center justify-between bg-neutral-50 px-6 lg:px-8">
	<!-- Title -->
	<div>
		<h1 class="font-display text-lg font-medium text-neutral-950">
			{title}
		</h1>
	</div>

	<!-- Right Section -->
	<div class="flex items-center gap-4">
		<!-- Notifications -->
		<button class="relative p-2 text-neutral-500 transition-colors hover:text-neutral-900">
			<svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
				<path
					stroke-linecap="round"
					stroke-linejoin="round"
					stroke-width="1.5"
					d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
				/>
			</svg>
			<!-- Notification Dot -->
			<span class="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-accent-500"></span>
		</button>

		<!-- User Menu -->
		<Dropdown align="right">
			{#snippet trigger()}
				<div class="flex items-center gap-3 py-1">
					{#if user.avatar}
						<img src={user.avatar} alt={user.name} class="h-8 w-8 rounded-full object-cover" />
					{:else}
						<div
							class="flex h-8 w-8 items-center justify-center bg-neutral-200 text-sm font-medium text-neutral-600"
						>
							{user.name.charAt(0).toUpperCase()}
						</div>
					{/if}
					<div class="hidden text-left md:block">
						<p class="text-sm font-medium text-neutral-900">{user.name}</p>
					</div>
					<svg
						class="h-4 w-4 text-neutral-400"
						fill="none"
						stroke="currentColor"
						viewBox="0 0 24 24"
					>
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="1.5"
							d="M19 9l-7 7-7-7"
						/>
					</svg>
				</div>
			{/snippet}

			<div class="border-b border-neutral-100 px-4 py-3">
				<p class="text-sm font-medium text-neutral-900">{user.name}</p>
				<p class="truncate text-xs text-neutral-500">{user.email}</p>
			</div>

			<DropdownItem href="/admin/settings">
				<svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="1.5"
						d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
					/>
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="1.5"
						d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
					/>
				</svg>
				Settings
			</DropdownItem>

			<DropdownItem href="/admin/login" destructive>
				<svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="1.5"
						d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
					/>
				</svg>
				Sign Out
			</DropdownItem>
		</Dropdown>
	</div>
</header>
