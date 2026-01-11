<script lang="ts">
	import { onMount } from 'svelte';

	let mounted = $state(false);

	onMount(() => {
		// Trigger animations after mount
		setTimeout(() => (mounted = true), 100);
	});
</script>

<section class="relative h-screen w-full overflow-hidden">
	<!-- Background Image -->
	<div class="absolute inset-0 z-0">
		<img src="/images/hero.png" alt="Scientia Hotel Exterior" class="h-full w-full object-cover" />
		<div
			class="absolute inset-0 bg-gradient-to-b from-neutral-950/70 via-neutral-950/40 to-neutral-950/80"
		></div>
	</div>

	<!-- Content -->
	<div class="container-luxury relative z-10 flex h-full items-center justify-center pt-20">
		<div class="flex max-w-4xl flex-col items-center text-center">
			<!-- Tag -->
			<div
				class="mb-4 flex items-center gap-4 text-sm font-medium tracking-[0.2em] text-white uppercase transition-all duration-700 ease-out
				{mounted ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}"
				style="transition-delay: 200ms"
			>
				<span class="text-white">Welcome to Scientia</span>
			</div>

			<!-- Heading -->
			<h1
				class="mb-4 font-display text-5xl leading-tight font-medium text-white transition-all duration-700 ease-out md:text-7xl lg:text-8xl
				{mounted ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}"
				style="transition-delay: 400ms"
			>
				Experience the <br />
				<span class="text-accent-400 italic">Art of Living</span>
			</h1>

			<!-- Description -->
			<p
				class="mb-8 max-w-2xl text-lg leading-relaxed font-light text-neutral-200 transition-all duration-700 ease-out md:text-xl
				{mounted ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}"
				style="transition-delay: 600ms"
			>
				Discover a sanctuary of modern luxury in the heart of Jakarta, where timeless elegance meets
				contemporary comfort.
			</p>

			<!-- Buttons -->
			<div
				class="flex flex-col items-center gap-4 transition-all duration-700 ease-out sm:flex-row
				{mounted ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}"
				style="transition-delay: 800ms"
			>
				<a
					href="/book"
					class="bg-accent-500 px-10 py-4 text-base font-bold tracking-widest text-neutral-950 uppercase transition-all duration-300 hover:bg-black hover:text-white"
				>
					Book Your Stay
				</a>
			</div>
		</div>
	</div>

	<!-- Scroll Indicator -->
	<div
		class="absolute bottom-10 left-1/2 z-10 -translate-x-1/2 text-white transition-all duration-700 ease-out
		{mounted ? 'translate-y-0 animate-bounce opacity-100' : 'translate-y-4 opacity-0'}"
		style="transition-delay: 1200ms"
	>
		<svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
			<path
				stroke-linecap="round"
				stroke-linejoin="round"
				stroke-width="2"
				d="M19 14l-7 7m0 0l-7-7m7 7V3"
			/>
		</svg>
	</div>
</section>
