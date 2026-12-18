<script lang="ts">
	import { page } from '$app/state';
	import NotFound from '#lib/components/NotFound.svelte';

	const NOT_FOUND_STATUS = 404;
	const genericMessage = 'Qualcosa è andato storto. Riprovate tra qualche istante.';
</script>

{#if page.status === NOT_FOUND_STATUS}
	<NotFound />
{:else}
	<NotFound message={genericMessage} />
{/if}
