<script lang="ts">
	type Props = {
		/** Shown under the title; defaults to the plain not-found wording. */
		message?: string;
	};

	let { message = 'La pagina che cercate non esiste o è stata spostata.' }: Props = $props();
</script>

<svelte:head>
	<title>Pagina non trovata · Francesca e Daniele</title>
</svelte:head>

<article class="page">
	<p class="script title">Oh no…</p>
	<h1 class="label status">Pagina non trovata</h1>
	<p class="intro">{message}</p>
	<a class="button" href="/">Torna alla pagina iniziale</a>
</article>

<style>
	.page {
		max-width: var(--measure);
		margin-inline: auto;
		padding: var(--space-2xl) var(--space-m);
		display: grid;
		justify-items: center;
		gap: var(--space-l);
		text-align: center;
	}

	.title {
		font-size: clamp(3.25rem, 9vw, 5rem);
	}

	.status {
		color: var(--stone);
	}

	.intro {
		font-size: 1.25rem;
		color: var(--ink-soft);
	}
</style>
