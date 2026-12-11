<script lang="ts">
	type Props = {
		title: string;
		intro: string;
		/** What the page will contain once the details are decided. */
		upcoming: string[];
	};

	let { title, intro, upcoming }: Props = $props();
</script>

<svelte:head>
	<title>{title} · Francesca e Daniele</title>
</svelte:head>

<article class="page">
	<h1 class="script title">{title}</h1>
	<p class="intro">{intro}</p>

	<div class="soon">
		<p class="label status">In preparazione</p>
		<p>Qui troverete presto:</p>
		<ul>
			{#each upcoming as item (item)}
				<li>{item}</li>
			{/each}
		</ul>
	</div>

	<a class="button button--quiet" href="/">Torna alla pagina iniziale</a>
</article>

<style>
	.page {
		max-width: var(--measure);
		margin-inline: auto;
		padding: var(--space-2xl) var(--space-m);
		display: grid;
		justify-items: start;
		gap: var(--space-l);
	}

	.title {
		font-size: clamp(3.25rem, 9vw, 5rem);
	}

	.intro {
		font-size: 1.25rem;
		color: var(--ink-soft);
	}

	.soon {
		width: 100%;
		display: grid;
		gap: var(--space-s);
		padding: var(--space-l);
		border: 1px solid var(--rule);
	}

	.status {
		color: var(--stone);
	}

	.soon ul {
		margin: 0;
		padding-left: 1.1em;
		display: grid;
		gap: var(--space-2xs);
	}
</style>
