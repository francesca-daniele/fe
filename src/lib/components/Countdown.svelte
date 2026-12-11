<script lang="ts">
	import { onMount } from 'svelte';
	import { daysUntilWedding } from '#lib/wedding.ts';

	// The page is prerendered, so this first value is from build time; it is refreshed in the browser.
	let days = $state(daysUntilWedding(new Date()));

	onMount(() => {
		days = daysUntilWedding(new Date());
	});

	const text = $derived.by(() => {
		if (days > 1) return `Mancano ${days} giorni`;
		if (days === 1) return 'Manca un giorno';
		if (days === 0) return 'È oggi';
		return 'Grazie di aver festeggiato con noi';
	});
</script>

<p class="countdown label">{text}</p>

<style>
	.countdown {
		color: var(--stone);
		font-variant-numeric: tabular-nums lining-nums;
	}
</style>
