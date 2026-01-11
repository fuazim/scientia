<script lang="ts">
	import Navbar from '$lib/components/sections/Navbar.svelte';
	import Hero from '$lib/components/sections/Hero.svelte';
	import Highlights from '$lib/components/sections/Highlights.svelte';
	import RoomsPreview from '$lib/components/sections/RoomsPreview.svelte';
	import Facilities from '$lib/components/sections/Facilities.svelte';
	import Testimonials from '$lib/components/sections/Testimonials.svelte';
	import BlogPreview from '$lib/components/sections/BlogPreview.svelte';
	import CTA from '$lib/components/sections/CTA.svelte';
	import Footer from '$lib/components/sections/Footer.svelte';
</script>

<svelte:head>
	<title>Scientia Hotel | Refined Luxury in the Heart of the City</title>
	<meta
		name="description"
		content="Experience refined luxury at Scientia Hotel. Modern elegance meets timeless comfort with world-class amenities, exquisite rooms, and exceptional service."
	/>
	<meta property="og:title" content="Scientia Hotel | Refined Luxury" />
	<meta
		property="og:description"
		content="Where modern elegance meets timeless comfort. Discover a sanctuary of sophistication."
	/>
	<meta property="og:type" content="website" />
</svelte:head>

<Navbar transparent />

<main>
	<Hero />
	<Highlights />
	<RoomsPreview />
	<section id="facilities">
		<Facilities />
	</section>
	<Testimonials />
	<BlogPreview />
	<CTA />
</main>

<Footer />
