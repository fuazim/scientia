<script lang="ts">
	interface Testimonial {
		id: string;
		name: string;
		role: string;
		content: string;
		rating: number;
		image?: string;
	}

	const testimonials: Testimonial[] = [
		{
			id: '1',
			name: 'Alexandra Chen',
			role: 'Business Executive',
			content:
				'Exceptional service and attention to detail. The staff anticipated our every need, making our corporate retreat absolutely seamless.',
			rating: 5,
			image:
				'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80'
		},
		{
			id: '2',
			name: 'Marcus Williams',
			role: 'Travel Blogger',
			content:
				"Hands down one of the most elegant hotels I've ever stayed at. The room design is stunning and the spa is world-class.",
			rating: 5,
			image:
				'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80'
		},
		{
			id: '3',
			name: 'Sophie Laurent',
			role: 'Architect',
			content:
				'The architectural details throughout the hotel are breathtaking. Every corner reveals thoughtful design and modern luxury.',
			rating: 5,
			image:
				'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80'
		},
		{
			id: '4',
			name: 'David Park',
			role: 'Tech Entrepreneur',
			content:
				'Perfect location and impeccable rooms. The high-speed WiFi and business center made working remotely a pleasure.',
			rating: 5,
			image:
				'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80'
		}
	];

	let currentIndex = $state(0);

	function nextTestimonial() {
		currentIndex = (currentIndex + 1) % testimonials.length;
	}

	function prevTestimonial() {
		currentIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;
	}
</script>

<section class="section-padding bg-neutral-100">
	<div class="container-luxury">
		<!-- Section Header -->
		<div class="mb-16 text-center md:mb-20">
			<span class="text-caption mb-4 block text-accent-600">Testimonials</span>
			<h2 class="text-display-md text-neutral-950">Guest Experiences</h2>
		</div>

		<!-- Testimonials Slider -->
		<div class="relative mx-auto max-w-4xl">
			<!-- Main Testimonial -->
			<div class="text-center">
				<!-- Quote Icon -->
				<div class="mb-8">
					<svg class="mx-auto h-12 w-12 text-accent-300" fill="currentColor" viewBox="0 0 24 24">
						<path
							d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"
						/>
					</svg>
				</div>

				<!-- Content -->
				<blockquote class="mb-10 font-display text-xl leading-relaxed text-neutral-800 md:text-2xl">
					"{testimonials[currentIndex].content}"
				</blockquote>

				<!-- Rating -->
				<div class="mb-6 flex items-center justify-center gap-1">
					{#each Array(5) as _, i}
						<svg
							class="h-5 w-5 {i < testimonials[currentIndex].rating
								? 'text-accent-500'
								: 'text-neutral-300'}"
							fill="currentColor"
							viewBox="0 0 20 20"
						>
							<path
								d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
							/>
						</svg>
					{/each}
				</div>

				<!-- Author -->
				<div class="flex items-center justify-center gap-4">
					{#if testimonials[currentIndex].image}
						<img
							src={testimonials[currentIndex].image}
							alt={testimonials[currentIndex].name}
							class="h-14 w-14 rounded-full object-cover"
						/>
					{/if}
					<div class="text-left">
						<p class="font-medium text-neutral-900">{testimonials[currentIndex].name}</p>
						<p class="text-sm text-neutral-500">{testimonials[currentIndex].role}</p>
					</div>
				</div>
			</div>

			<!-- Navigation -->
			<div class="mt-12 flex items-center justify-center gap-4">
				<button
					onclick={prevTestimonial}
					class="p-3 text-neutral-400 transition-colors hover:text-neutral-900"
					aria-label="Previous testimonial"
				>
					<svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="1.5"
							d="M15 19l-7-7 7-7"
						/>
					</svg>
				</button>

				<!-- Dots -->
				<div class="flex items-center gap-2">
					{#each testimonials as _, i}
						<button
							onclick={() => (currentIndex = i)}
							class="h-2 w-2 rounded-full transition-all duration-300 {currentIndex === i
								? 'w-6 bg-neutral-900'
								: 'bg-neutral-300 hover:bg-neutral-400'}"
							aria-label="Go to testimonial {i + 1}"
						></button>
					{/each}
				</div>

				<button
					onclick={nextTestimonial}
					class="p-3 text-neutral-400 transition-colors hover:text-neutral-900"
					aria-label="Next testimonial"
				>
					<svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="1.5"
							d="M9 5l7 7-7 7"
						/>
					</svg>
				</button>
			</div>
		</div>
	</div>
</section>
