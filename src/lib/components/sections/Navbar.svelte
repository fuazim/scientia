<script lang="ts">
	import Button from '$lib/components/ui/Button.svelte';

	interface NavItem {
		label: string;
		href: string;
	}

	let { transparent = false }: { transparent?: boolean } = $props();

	const navItems: NavItem[] = [
		{ label: 'Hotel', href: '/#about' },
		{ label: 'Rooms', href: '/rooms' },
		{ label: 'Experiences', href: '/#facilities' },
		{ label: 'Wellness', href: '/#wellness' },
		{ label: 'Events', href: '/events' },
		{ label: 'Dining', href: '/dining' },
		{ label: 'Blog', href: '/blog' }
	];

	let mobileMenuOpen = $state(false);
	let scrolled = $state(false);

	$effect(() => {
		const handleScroll = () => {
			scrolled = window.scrollY > 50;
		};

		window.addEventListener('scroll', handleScroll);
		return () => window.removeEventListener('scroll', handleScroll);
	});
</script>

<header
	class="fixed top-0 right-0 left-0 z-50 transition-all duration-500
		{scrolled || !transparent ? 'bg-neutral-950/95 backdrop-blur-sm' : 'bg-transparent'}
	"
>
	<nav class="container-luxury">
		<div class="flex h-20 items-center justify-between lg:h-24">
			<!-- Logo -->
			<a href="/" class="block">
				<img src="/logos/scientia-logo.svg" alt="Scientia Hotel" class="h-12 w-auto" />
			</a>

			<!-- Desktop Navigation - Center -->
			<div class="hidden items-center gap-8 lg:flex">
				{#each navItems as item}
					<a
						href={item.href}
						class="text-sm font-medium tracking-wider text-white uppercase transition-colors hover:text-accent-400"
					>
						{item.label}
					</a>
				{/each}
			</div>

			<!-- Right Section - Phone & Book Button -->
			<div class="hidden items-center gap-6 lg:flex">
				<!-- Phone -->
				<a
					href="tel:+622112345678"
					class="text-sm tracking-wide text-white transition-colors hover:text-accent-400"
				>
					TEL. +62 21 1234 5678
				</a>

				<!-- Book Button - Rectangular Style -->
				<a
					href="/book"
					class="relative bg-accent-500 px-8 py-3 text-sm font-bold tracking-widest text-neutral-950
						uppercase transition-all duration-300
						hover:bg-white hover:text-accent-500
					"
				>
					Book
				</a>
			</div>

			<!-- Mobile Menu Button -->
			<button
				onclick={() => (mobileMenuOpen = !mobileMenuOpen)}
				class="-mr-2 p-2 text-neutral-50 lg:hidden"
				aria-label="Toggle menu"
			>
				<svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					{#if mobileMenuOpen}
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="1.5"
							d="M6 18L18 6M6 6l12 12"
						/>
					{:else}
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="1.5"
							d="M4 6h16M4 12h16M4 18h16"
						/>
					{/if}
				</svg>
			</button>
		</div>

		<!-- Mobile Menu -->
		{#if mobileMenuOpen}
			<div class="animate-in slide-in-from-top bg-neutral-950/95 pb-6 duration-300 lg:hidden">
				<div class="flex flex-col gap-4 pt-4">
					{#each navItems as item}
						<a
							href={item.href}
							onclick={() => (mobileMenuOpen = false)}
							class="py-2 text-sm font-medium tracking-wide text-neutral-300 uppercase transition-colors hover:text-neutral-50"
						>
							{item.label}
						</a>
					{/each}
					<div class="flex flex-col gap-3 pt-4">
						<a href="tel:+622112345678" class="text-sm text-neutral-400"> TEL. +62 21 1234 5678 </a>
						<Button href="/book" variant="accent" fullWidth>Book Now</Button>
					</div>
				</div>
			</div>
		{/if}
	</nav>
</header>
