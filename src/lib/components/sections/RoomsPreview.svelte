<script lang="ts">
	import { fade, slide } from 'svelte/transition';
	import { reveal } from '$lib/actions/reveal';

	interface Room {
		id: string;
		name: string;
		price: string;
		images: string[];
	}

	const rooms: Room[] = [
		{
			id: '1',
			name: 'Garden Terrace Suites',
			price: '2.500.000',
			images: [
				'/images/rooms/garden-terrace-suites/garden-terrace-suites-1.png',
				'/images/rooms/garden-terrace-suites/garden-terrace-suites-2.png',
				'/images/rooms/garden-terrace-suites/garden-terrace-suites-3.png',
				'/images/rooms/garden-terrace-suites/garden-terrace-suites-4.png'
			]
		},
		{
			id: '2',
			name: 'Swim Up Suites',
			price: '3.500.000',
			images: [
				'/images/rooms/swim-up-suites/swin-up-suites-1.png',
				'/images/rooms/swim-up-suites/swin-up-suites-2.png',
				'/images/rooms/swim-up-suites/swin-up-suites-3.png',
				'/images/rooms/swim-up-suites/swin-up-suites-4.png'
			]
		},
		{
			id: '3',
			name: 'Sunset View Suites',
			price: '4.500.000',
			images: [
				'/images/rooms/sunset-view-suites/sunset-view-suites-1.png',
				'/images/rooms/sunset-view-suites/sunset-view-suites-2.png',
				'/images/rooms/sunset-view-suites/sunset-view-suites-3.png',
				'/images/rooms/sunset-view-suites/sunset-view-suites-4.png'
			]
		}
	];

	let selectedRoom = $state(rooms[0]);
	let activeImageIndex = $state(0);

	function selectRoom(room: Room) {
		selectedRoom = room;
		activeImageIndex = 0;
	}
</script>

<!-- Room Image & Gallery Snippet -->
{#snippet roomPreview(room: Room, index: number)}
	<div class="pointer-events-auto relative h-full w-full overflow-hidden bg-neutral-900">
		{#key `${room.id}-${index}`}
			<div class="absolute inset-0 h-full w-full" in:fade={{ duration: 500 }}>
				<img src={room.images[index]} alt={room.name} class="h-full w-full object-cover" />
				<!-- Subtle Overlay -->
				<div
					class="pointer-events-none absolute inset-0 bg-gradient-to-t from-neutral-950/40 via-transparent to-transparent"
				></div>
			</div>
		{/key}

		<!-- Gallery Thumbnails (Overlay) -->
		{#if room.images.length > 1}
			<div
				class="absolute bottom-12 left-1/2 z-20 flex -translate-x-1/2 gap-3"
				transition:slide={{ axis: 'y', duration: 300 }}
			>
				{#each room.images as img, i}
					<button
						class="relative h-14 w-20 overflow-hidden transition-all duration-300 {index === i
							? 'scale-105 opacity-100 shadow-lg'
							: 'scale-95 opacity-50 shadow-none hover:scale-100 hover:opacity-100'}"
						onclick={(e) => {
							e.stopPropagation();
							activeImageIndex = i;
						}}
					>
						<img src={img} alt="Thumbnail {i + 1}" class="h-full w-full object-cover" />
					</button>
				{/each}
			</div>
		{/if}
	</div>
{/snippet}

<section class="relative bg-neutral-950">
	<!-- Desktop Right Image (Full Bleed) -->
	<div
		use:reveal={{ delay: 100, x: 50, y: 0 }}
		class="absolute top-0 right-0 bottom-0 z-0 hidden w-[55%] lg:block"
	>
		{@render roomPreview(selectedRoom, activeImageIndex)}
	</div>

	<div class="container-luxury pointer-events-none relative z-10 mx-auto h-full">
		<div class="grid min-h-[700px] grid-cols-1 gap-12 lg:grid-cols-12">
			<!-- Left Panel: List -->
			<div
				use:reveal={{ delay: 200, x: -40, y: 0 }}
				class="pointer-events-auto order-2 flex flex-col justify-center py-24 lg:order-1 lg:col-span-5"
			>
				<div class="mb-12">
					<span class="mb-5 block text-xs font-bold tracking-[0.25em] text-neutral-400 uppercase">
						Discover Our Rooms
					</span>
					<h2 class="font-display text-5xl font-medium text-white">Luxury interior</h2>
				</div>

				<div class="flex flex-col gap-8">
					{#each rooms as room}
						<button
							class="group relative flex items-stretch gap-0 overflow-hidden p-0 text-left transition-all duration-300 {selectedRoom.id ===
							room.id
								? 'bg-neutral-50'
								: 'bg-white hover:bg-neutral-50'}"
							onclick={() => selectRoom(room)}
						>
							<!-- Active Indicator Line -->
							{#if selectedRoom.id === room.id}
								<div
									class="absolute top-0 right-0 bottom-0 w-1 bg-accent-500"
									transition:fade={{ duration: 200 }}
								></div>
							{/if}

							<!-- Thumbnail -->
							<div class="w-40 shrink-0 overflow-hidden bg-neutral-100">
								<img
									src={room.images[0]}
									alt={room.name}
									class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
								/>
							</div>

							<!-- Info -->
							<div class="flex flex-col justify-center p-6">
								<h3
									class="mb-2 font-display text-xl transition-colors {selectedRoom.id === room.id
										? 'text-accent-500'
										: 'text-neutral-950 group-hover:text-accent-500'}"
								>
									{room.name}
								</h3>
								<p class="text-sm font-medium tracking-wide text-neutral-500">
									Starting from <span class="font-bold text-neutral-950">IDR {room.price}</span
									>/Night
								</p>
							</div>
						</button>
					{/each}
				</div>
			</div>

			<!-- Mobile Right Panel (Image) -->
			<div
				use:reveal={{ delay: 100, x: 30, y: 0 }}
				class="pointer-events-auto relative order-1 h-[400px] w-full lg:hidden"
			>
				{@render roomPreview(selectedRoom, activeImageIndex)}
			</div>
		</div>
	</div>
</section>
