<script lang="ts">
	import Button from '$lib/components/ui/Button.svelte';

	interface CTAProps {
		headline?: string;
		subheadline?: string;
		backgroundImage?: string;
	}

	let {
		headline = 'Begin Your Journey',
		subheadline = 'Reserve your experience at Scientia Hotel and discover what true luxury feels like.',
		backgroundImage = 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=2000&q=80'
	}: CTAProps = $props();
</script>

<section class="relative overflow-hidden py-24 md:py-32">
	<!-- Background Image -->
	<div class="absolute inset-0">
		<img src={backgroundImage} alt="" class="h-full w-full object-cover" aria-hidden="true" />
		<div class="absolute inset-0 bg-neutral-950/70"></div>
	</div>

	<!-- Content -->
	<div class="container-luxury relative z-10 text-center">
		<h2 class="text-display-lg mx-auto mb-6 max-w-3xl text-neutral-50">
			{headline}
		</h2>
		<p class="text-body-lg mx-auto mb-10 max-w-xl text-neutral-300">
			{subheadline}
		</p>

		<div class="flex flex-col items-center justify-center gap-4 sm:flex-row">
			<Button href="/book" variant="accent" size="lg">Book Your Stay</Button>
			<Button
				href="/contact"
				variant="ghost"
				size="lg"
				class="text-neutral-200 hover:bg-white/10 hover:text-neutral-50"
			>
				Contact Us
			</Button>
		</div>
	</div>
</section>
