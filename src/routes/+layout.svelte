<script lang="ts">
	import './layout.css';
	import Toast from '$lib/components/ui/Toast.svelte';

	let { children } = $props();
</script>

<svelte:head>
	<meta charset="utf-8" />
	<meta name="viewport" content="width=device-width, initial-scale=1" />
	<link rel="icon" type="image/svg+xml" href="/favicon.svg" />
	<meta name="theme-color" content="#0a0a0a" />
</svelte:head>

{@render children()}

<!-- Global Toast Container -->
<Toast />
