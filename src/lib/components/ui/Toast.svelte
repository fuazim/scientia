<script lang="ts" module>
	import { writable } from 'svelte/store';

	export type ToastType = 'success' | 'error' | 'warning' | 'info';

	export interface ToastMessage {
		id: string;
		type: ToastType;
		message: string;
		duration?: number;
	}

	function createToastStore() {
		const { subscribe, update } = writable<ToastMessage[]>([]);

		function add(type: ToastType, message: string, duration = 4000) {
			const id = crypto.randomUUID();
			const toast: ToastMessage = { id, type, message, duration };

			update((toasts) => [...toasts, toast]);

			if (duration > 0) {
				setTimeout(() => remove(id), duration);
			}

			return id;
		}

		function remove(id: string) {
			update((toasts) => toasts.filter((t) => t.id !== id));
		}

		return {
			subscribe,
			success: (message: string, duration?: number) => add('success', message, duration),
			error: (message: string, duration?: number) => add('error', message, duration),
			warning: (message: string, duration?: number) => add('warning', message, duration),
			info: (message: string, duration?: number) => add('info', message, duration),
			remove
		};
	}

	export const toast = createToastStore();
</script>

<script lang="ts">
	import { flip } from 'svelte/animate';

	const iconPaths: Record<ToastType, string> = {
		success: 'M5 13l4 4L19 7',
		error: 'M6 18L18 6M6 6l12 12',
		warning:
			'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z',
		info: 'M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z'
	};

	const colorClasses: Record<ToastType, string> = {
		success: 'bg-[oklch(0.95_0.05_145)] text-[oklch(0.30_0.15_145)]',
		error: 'bg-[oklch(0.95_0.05_25)] text-[oklch(0.40_0.20_25)]',
		warning: 'bg-[oklch(0.95_0.05_85)] text-[oklch(0.40_0.15_85)]',
		info: 'bg-[oklch(0.95_0.05_230)] text-[oklch(0.40_0.12_230)]'
	};

	let toasts: ToastMessage[] = $state([]);

	toast.subscribe((value) => {
		toasts = value;
	});
</script>

{#if toasts.length > 0}
	<div class="fixed right-6 bottom-6 z-50 flex max-w-md flex-col gap-3" aria-live="polite">
		{#each toasts as t (t.id)}
			<div
				animate:flip={{ duration: 300 }}
				class="flex items-start gap-3 px-5 py-4 {colorClasses[
					t.type
				]} animate-in slide-in-from-right fade-in duration-300"
				role="alert"
			>
				<svg
					class="mt-0.5 h-5 w-5 flex-shrink-0"
					fill="none"
					stroke="currentColor"
					viewBox="0 0 24 24"
				>
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="1.5"
						d={iconPaths[t.type]}
					/>
				</svg>

				<p class="flex-1 text-sm font-medium">{t.message}</p>

				<button
					onclick={() => toast.remove(t.id)}
					class="flex-shrink-0 opacity-60 transition-opacity hover:opacity-100"
					aria-label="Dismiss"
				>
					<svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M6 18L18 6M6 6l12 12"
						/>
					</svg>
				</button>
			</div>
		{/each}
	</div>
{/if}
