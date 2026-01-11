<script lang="ts">
	import Button from '$lib/components/ui/Button.svelte';
	import Badge from '$lib/components/ui/Badge.svelte';

	interface BlogPost {
		id: string;
		slug: string;
		title: string;
		excerpt: string;
		coverImage: string;
		category: string;
		publishedAt: string;
		readTime: number;
	}

	const posts: BlogPost[] = [
		{
			id: '1',
			slug: 'art-of-luxury-travel',
			title: 'The Art of Luxury Travel in 2024',
			excerpt:
				'Discover the emerging trends shaping premium hospitality and what modern travelers seek in their journeys.',
			coverImage:
				'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=800&q=80',
			category: 'Travel',
			publishedAt: '2024-01-15',
			readTime: 5
		},
		{
			id: '2',
			slug: 'wellness-retreat-guide',
			title: 'Your Complete Wellness Retreat Guide',
			excerpt:
				'How our spa and wellness facilities help guests achieve balance and rejuvenation during their stay.',
			coverImage:
				'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800&q=80',
			category: 'Wellness',
			publishedAt: '2024-01-10',
			readTime: 4
		},
		{
			id: '3',
			slug: 'culinary-excellence',
			title: 'Culinary Excellence: Behind Our Kitchen',
			excerpt:
				'Meet our executive chef and explore the philosophy behind our award-winning restaurant.',
			coverImage:
				'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80',
			category: 'Dining',
			publishedAt: '2024-01-05',
			readTime: 6
		}
	];

	function formatDate(dateString: string): string {
		return new Date(dateString).toLocaleDateString('en-US', {
			month: 'long',
			day: 'numeric',
			year: 'numeric'
		});
	}
</script>

<section class="section-padding bg-neutral-50">
	<div class="container-luxury">
		<!-- Section Header -->
		<div class="mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
			<div>
				<span class="text-caption mb-4 block text-accent-600">Our Stories</span>
				<h2 class="text-display-md text-neutral-950">Latest from the Blog</h2>
			</div>
			<Button href="/blog" variant="secondary">View All Articles</Button>
		</div>

		<!-- Blog Grid -->
		<div class="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
			{#each posts as post}
				<a href="/blog/{post.slug}" class="group block">
					<!-- Image -->
					<div class="relative mb-5 aspect-[16/10] overflow-hidden">
						<img
							src={post.coverImage}
							alt={post.title}
							class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
							loading="lazy"
						/>
					</div>

					<!-- Content -->
					<div>
						<div class="mb-3 flex items-center gap-3">
							<Badge variant="default" size="sm">{post.category}</Badge>
							<span class="text-xs text-neutral-400">{post.readTime} min read</span>
						</div>

						<h3
							class="mb-2 font-display text-lg font-medium text-neutral-950 transition-colors group-hover:text-accent-700"
						>
							{post.title}
						</h3>

						<p class="text-body-sm mb-4 line-clamp-2 text-neutral-500">
							{post.excerpt}
						</p>

						<time class="text-xs text-neutral-400" datetime={post.publishedAt}>
							{formatDate(post.publishedAt)}
						</time>
					</div>
				</a>
			{/each}
		</div>
	</div>
</section>
