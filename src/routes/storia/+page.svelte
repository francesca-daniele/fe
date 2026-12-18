<script lang="ts">
	import { couple } from '#lib/wedding.ts';
</script>

<svelte:head>
	<title>La nostra storia · {couple}</title>
	<meta
		name="description"
		content="La storia di Francesca e Daniele: dall'ufficio dove si sono conosciuti nel 2022 alla proposta a New York, fino al matrimonio a Boccadasse."
	/>
</svelte:head>

<!-- Text: the couple's own words, from material/la-nostra-storia.md. -->
<article class="story-page">
	<header class="intro">
		<h1 class="script title">La nostra storia</h1>
		<p class="lead">
			La nostra storia inizia nel 2022, in un luogo e in un momento in cui nessuno dei due avrebbe
			immaginato che sarebbe successo qualcosa di così speciale: tra le scrivanie di un ufficio.
		</p>
	</header>

	<div class="prose">
		<p>
			Quello che inizialmente era un semplice rapporto tra colleghi, fatto di chiacchiere, sorrisi e
			momenti condivisi, ha iniziato pian piano a trasformarsi. È nata un'intesa speciale, una
			complicità sempre più forte, fino a diventare qualcosa che andava ben oltre il lavoro.
		</p>
		<p>
			Da allora abbiamo condiviso tanto: viaggi, avventure, nuovi posti da scoprire e ricordi da
			custodire.
		</p>
	</div>

	<div class="pair">
		<figure class="pair-photo tall">
			<enhanced:img
				class="photo"
				src="#lib/assets/photos/ritratto.jpg"
				alt="Francesca e Daniele, stretti l'uno all'altra, si guardano sorridendo."
				sizes="(min-width: 48rem) 22rem, 46vw"
				loading="lazy"
			/>
		</figure>
		<figure class="pair-photo short">
			<enhanced:img
				class="photo"
				src="#lib/assets/photos/abbraccio.jpg"
				alt="Daniele abbraccia Francesca da dietro mentre lei ride con un mazzo di fiori in mano."
				sizes="(min-width: 48rem) 22rem, 46vw"
				loading="lazy"
			/>
		</figure>
	</div>

	<figure class="wide-photo">
		<enhanced:img
			class="photo"
			src="#lib/assets/photos/new-york.jpg"
			alt="A New York, sul lungofiume davanti allo skyline di Manhattan, Daniele in ginocchio con l'anello chiede a Francesca di sposarlo, e lei si copre il viso per l'emozione."
			sizes="(min-width: 56rem) 52rem, 100vw"
			loading="lazy"
		/>
		<figcaption class="label">New York</figcaption>
	</figure>

	<div class="prose">
		<p>
			Tra le mille luci della città di New York abbiamo deciso di condividere il resto della nostra
			vita insieme, un sì che ha aperto le porte a un nuovo capitolo della nostra vita.
		</p>
		<p>
			E poi è arrivato Filippo, il regalo più grande, che ha reso la nostra storia ancora più bella
			e ci ha trasformati in una famiglia.
		</p>
		<p class="closing">
			Il nostro viaggio più bello è appena cominciato. E siamo felici di festeggiare questo nuovo
			inizio insieme a voi! ❤️
		</p>
	</div>

	<nav class="next" aria-label="Continua">
		<a class="button" href="/programma">Il programma della giornata</a>
		<a class="back label" href="/">Torna alla pagina iniziale</a>
	</nav>
</article>

<style>
	.story-page {
		padding: var(--space-2xl) var(--space-m);
		display: grid;
		justify-items: center;
		gap: var(--space-xl);
	}

	.intro,
	.prose {
		width: 100%;
		max-width: var(--measure);
	}

	.intro {
		display: grid;
		gap: var(--space-l);
		text-align: center;
	}

	.title {
		font-size: clamp(3.5rem, 11vw, 5.5rem);
	}

	.lead {
		font-size: 1.3125rem;
		line-height: 1.55;
		color: var(--ink);
		text-wrap: pretty;
	}

	.prose {
		display: grid;
		gap: var(--space-m);
		color: var(--ink-soft);
	}

	.prose p {
		text-wrap: pretty;
	}

	.closing {
		margin-top: var(--space-xs);
		color: var(--ink);
		font-size: 1.1875rem;
	}

	/* Two photos, offset like prints laid on a table. */
	.pair {
		width: 100%;
		max-width: 46rem;
		display: grid;
		grid-template-columns: 1fr 1fr;
		align-items: start;
		gap: var(--space-m);
	}

	.pair-photo,
	.wide-photo {
		margin: 0;
		overflow: hidden;
		background: var(--mist);
	}

	.pair-photo :global(picture),
	.wide-photo :global(picture) {
		height: 100%;
	}

	.pair-photo :global(img),
	.wide-photo :global(img) {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.tall {
		aspect-ratio: 2 / 3;
	}

	.short {
		aspect-ratio: 4 / 5;
		margin-top: 22%;
	}

	/* Frame only the couple: the source has other guests at both edges. */
	.short :global(img) {
		object-position: 46% 40%;
	}

	.wide-photo {
		width: 100%;
		max-width: 52rem;
		display: grid;
		gap: var(--space-s);
		background: none;
	}

	.wide-photo :global(picture) {
		aspect-ratio: 4 / 3;
		overflow: hidden;
		background: var(--mist);
	}

	/* Keeps both people in frame. */
	.wide-photo :global(img) {
		object-position: 46% 45%;
	}

	.wide-photo figcaption {
		color: var(--stone);
		text-align: center;
	}

	.next {
		display: grid;
		justify-items: center;
		gap: var(--space-m);
		margin-top: var(--space-l);
	}

	.back {
		padding-block: var(--space-xs);
		text-decoration: underline;
		text-underline-offset: 0.5em;
	}
</style>
