<script lang="ts">
	import CalendarButton from '#lib/components/CalendarButton.svelte';
	import Countdown from '#lib/components/Countdown.svelte';
	import { ceremonyTime, church, couple, dateLabel, dateLong, dinner, nav } from '#lib/wedding.ts';

	const descriptions: Record<string, string> = {
		'/storia': 'Come siamo arrivati fin qui, da New York a Boccadasse.',
		'/programma': `Cerimonia alle ${ceremonyTime}, poi la cena a ${dinner.name}.`,
		'/lista-nozze': 'Per chi desidera farci un regalo.',
		'/rsvp': 'Confermate la vostra presenza con i vostri dati di invito.'
	};

	const hubItems = nav.filter((item) => item.href !== '/storia');
</script>

<svelte:head>
	<title>{couple} · {dateLabel}</title>
	<meta
		name="description"
		content="Francesca e Daniele si sposano {dateLong} alle {ceremonyTime} nella Chiesa di Sant'Antonio a Boccadasse, Genova."
	/>
</svelte:head>

<section class="hero" aria-labelledby="hero-title">
	<figure class="hero-photo">
		<enhanced:img
			class="photo"
			src="#lib/assets/photos/new-york.jpg"
			alt="A New York, sul lungofiume davanti allo skyline di Manhattan, Daniele in ginocchio con l'anello chiede a Francesca di sposarlo, e lei si copre il viso per l'emozione."
			sizes="(min-width: 75rem) 55vw, (min-width: 62rem) 50vw, 100vw"
			fetchpriority="high"
			loading="eager"
		/>
	</figure>

	<div class="hero-text">
		<p class="script save" aria-hidden="true">Save the Date</p>
		<h1 id="hero-title" class="names caps">
			<span class="visually-hidden">Save the date: </span>{couple}
		</h1>
		<p class="date caps"><time datetime="2027-07-17">{dateLabel}</time></p>
		<p class="where">
			Sabato · ore {ceremonyTime}<br />
			<a href={church.mapsUrl} target="_blank" rel="noopener noreferrer"
				>{church.name}<span class="visually-hidden"> (apre la mappa)</span></a
			>, {church.place}
		</p>
		<p class="dinner">
			A seguire, cena a
			<a href={dinner.mapsUrl} target="_blank" rel="noopener noreferrer"
				>{dinner.name}<span class="visually-hidden"> (apre la mappa)</span></a
			>
		</p>
		<div class="actions">
			<CalendarButton />
			<Countdown />
		</div>
	</div>
</section>

<section class="story" aria-labelledby="story-title">
	<div class="story-text">
		<h2 id="story-title" class="script section-title">La nostra storia</h2>
		<!-- Excerpt of the couple's own words, from material/la-nostra-storia.md. -->
		<p>
			La nostra storia inizia nel 2022, in un luogo e in un momento in cui nessuno dei due avrebbe
			immaginato che sarebbe successo qualcosa di così speciale: tra le scrivanie di un ufficio.
		</p>
		<p>
			Tra le mille luci della città di New York abbiamo deciso di condividere il resto della nostra
			vita insieme.
		</p>
		<a class="more label" href="/storia">Leggi la nostra storia</a>
	</div>

	<div class="story-photos">
		<figure class="story-photo tall">
			<enhanced:img
				class="photo"
				src="#lib/assets/photos/ritratto.jpg"
				alt="Francesca e Daniele, stretti l'uno all'altra, si guardano sorridendo."
				sizes="(min-width: 62rem) 22rem, 60vw"
				loading="lazy"
			/>
		</figure>
		<figure class="story-photo wide">
			<enhanced:img
				class="photo"
				src="#lib/assets/photos/abbraccio.jpg"
				alt="Daniele abbraccia Francesca da dietro mentre lei ride con un mazzo di fiori in mano."
				sizes="(min-width: 62rem) 30rem, 80vw"
				loading="lazy"
			/>
		</figure>
	</div>
</section>

<section class="hub" aria-labelledby="hub-title">
	<h2 id="hub-title" class="script section-title">Tutto quello che vi serve</h2>
	<p class="hub-intro muted">
		Le informazioni arriveranno un po' alla volta: tornate a trovarci nei prossimi mesi.
	</p>

	<ul class="hub-list" role="list">
		{#each hubItems as item (item.href)}
			<li>
				{#if item.upcoming}
					<div class="hub-row is-upcoming" aria-disabled="true">
						<span class="hub-name caps">{item.label}</span>
						<span class="hub-desc">{descriptions[item.href]}</span>
						<span class="hub-status label">{item.upcoming}</span>
					</div>
				{:else}
					<a class="hub-row" href={item.href}>
						<span class="hub-name caps">{item.label}</span>
						<span class="hub-desc">{descriptions[item.href]}</span>
						<span class="hub-status label">
							Scopri
							<svg viewBox="0 0 24 12" aria-hidden="true">
								<path d="M0 6h22M17 1l5 5-5 5" fill="none" stroke="currentColor" />
							</svg>
						</span>
					</a>
				{/if}
			</li>
		{/each}
	</ul>
</section>

<section class="closing" aria-label="Vi aspettiamo">
	<p class="script closing-line">Vi aspettiamo</p>
	<p class="caps closing-date">Boccadasse · Genova</p>
</section>

<style>
	/* ---------- Hero: the Save the Date card, opened ---------- */
	.hero {
		display: grid;
		grid-template-rows: auto 1fr;
		max-width: var(--page);
		margin-inline: auto;
	}

	.hero-photo {
		height: 42svh;
		min-height: 15rem;
		overflow: hidden;
		background: var(--mist);
	}

	.hero-photo :global(picture),
	.story-photo :global(picture) {
		height: 100%;
	}

	.hero-photo :global(img) {
		width: 100%;
		height: 100%;
		object-fit: cover;
		/* Keeps both people in frame whichever way the photo is cropped. */
		object-position: 44% 30%;
	}

	.hero-text {
		display: grid;
		justify-items: center;
		align-content: center;
		text-align: center;
		gap: var(--space-s);
		padding: var(--space-l) var(--space-m) var(--space-xl);
	}

	.save {
		font-size: clamp(3.75rem, 15vw, 6rem);
		margin-bottom: var(--space-2xs);
		animation: write 1100ms var(--ease-out) 100ms both;
	}

	.names {
		font-size: clamp(1.0625rem, 4.6vw, 1.75rem);
		font-weight: 500;
		line-height: 1.3;
		text-wrap: balance;
		animation: settle 700ms var(--ease-out) 350ms both;
	}

	.date {
		font-size: clamp(1rem, 4vw, 1.5rem);
		animation: settle 700ms var(--ease-out) 420ms both;
	}

	.where {
		margin-top: var(--space-xs);
		color: var(--ink-soft);
		line-height: 1.5;
		animation: settle 700ms var(--ease-out) 490ms both;
	}

	.where a,
	.dinner a {
		color: var(--ink);
	}

	.dinner {
		color: var(--ink-soft);
		line-height: 1.5;
		animation: settle 700ms var(--ease-out) 520ms both;
	}

	.actions {
		display: grid;
		justify-items: center;
		gap: var(--space-m);
		margin-top: var(--space-m);
		animation: settle 700ms var(--ease-out) 560ms both;
	}

	@keyframes write {
		from {
			clip-path: inset(0 100% 0 0);
		}
		to {
			clip-path: inset(0 -5% 0 0);
		}
	}

	@keyframes settle {
		from {
			opacity: 0;
			translate: 0 0.5rem;
		}
	}

	/* ---------- Shared section voices ---------- */
	.section-title {
		font-size: clamp(3rem, 10vw, 4.5rem);
	}

	.muted {
		color: var(--stone);
	}

	/* ---------- Story ---------- */
	.story {
		max-width: var(--page);
		margin-inline: auto;
		padding: var(--space-2xl) var(--space-m);
		display: grid;
		gap: var(--space-xl);
		border-top: 1px solid var(--rule);
	}

	.story-text {
		display: grid;
		gap: var(--space-m);
		max-width: var(--measure);
		align-content: center;
	}

	.story-text .section-title {
		margin-bottom: var(--space-xs);
	}

	.more {
		justify-self: start;
		margin-top: var(--space-xs);
		padding-block: var(--space-xs);
		text-decoration: underline;
		text-underline-offset: 0.5em;
	}

	.story-photos {
		display: grid;
		grid-template-columns: 5fr 7fr;
		align-items: end;
		gap: var(--space-m);
	}

	.story-photo {
		overflow: hidden;
		background: var(--mist);
	}

	.story-photo :global(img) {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.tall {
		aspect-ratio: 2 / 3;
	}

	.wide {
		aspect-ratio: 4 / 5;
		margin-bottom: 18%;
	}

	/* Frame only the couple: the source has other guests at both edges. */
	.wide :global(img) {
		object-position: 46% 40%;
	}

	/* ---------- Hub ---------- */
	.hub {
		background: var(--mist);
		padding: var(--space-2xl) var(--space-m);
		display: grid;
		justify-items: center;
		text-align: center;
	}

	.hub-intro {
		max-width: var(--measure);
		margin-top: var(--space-m);
	}

	.hub-list {
		width: 100%;
		max-width: 56rem;
		margin-top: var(--space-xl);
		border-top: 1px solid var(--ink);
		text-align: left;
	}

	.hub-list li {
		border-bottom: 1px solid var(--rule);
	}

	.hub-row {
		display: grid;
		grid-template-columns: 1fr auto;
		grid-template-areas:
			'name status'
			'desc desc';
		align-items: baseline;
		gap: var(--space-2xs) var(--space-m);
		padding: var(--space-m) var(--space-2xs);
		text-decoration: none;
	}

	.hub-name {
		grid-area: name;
		font-size: 1rem;
		font-weight: 500;
		letter-spacing: 0.24em;
		margin-inline-end: 0;
	}

	.hub-desc {
		grid-area: desc;
		color: var(--ink-soft);
	}

	.hub-status {
		grid-area: status;
		display: inline-flex;
		align-items: center;
		gap: var(--space-xs);
		font-size: 0.8125rem;
		white-space: nowrap;
	}

	.hub-status svg {
		width: 1.5rem;
		height: 0.75rem;
		stroke-width: 1.25;
		transition: translate 300ms var(--ease-out);
	}

	a.hub-row:hover .hub-status svg,
	a.hub-row:focus-visible .hub-status svg {
		translate: 0.375rem 0;
	}

	a.hub-row:hover .hub-name {
		text-decoration: underline;
		text-underline-offset: 0.4em;
	}

	.is-upcoming .hub-name,
	.is-upcoming .hub-desc,
	.is-upcoming .hub-status {
		color: var(--stone);
	}

	.is-upcoming .hub-status {
		border: 1px solid var(--rule);
		padding: 0.2rem 0.5rem;
		background: var(--paper);
	}

	/* ---------- Closing ---------- */
	.closing {
		display: grid;
		justify-items: center;
		gap: var(--space-m);
		padding: var(--space-2xl) var(--space-m);
		text-align: center;
	}

	.closing-line {
		font-size: clamp(3.5rem, 12vw, 6rem);
	}

	.closing-date {
		font-size: 1rem;
		color: var(--ink-soft);
	}

	/* ---------- Wider screens ---------- */
	@media (min-width: 40rem) {
		.hub-row {
			grid-template-columns: 17rem 1fr auto;
			grid-template-areas: 'name desc status';
			padding: var(--space-l) var(--space-xs);
			gap: var(--space-l);
		}
	}

	@media (min-width: 62rem) {
		/*
		 * Full-bleed split: the photo fills the first screen's full height, flush left.
		 * The hero is never taller than 2.5x the photo column's width, so at most about
		 * half of the photo's width is cropped and, with object-position 44%, both people
		 * (25%-69% of the photo's width) always stay in frame.
		 */
		.hero {
			--photo-col: 50vw;

			grid-template-columns: var(--photo-col) 1fr;
			grid-template-rows: none;
			max-width: none;
			height: min(calc(100svh - var(--header-h)), calc(var(--photo-col) * 2.5));
			min-height: 34rem;
		}

		.hero-photo {
			height: auto;
			min-height: 0;
		}

		.hero-text {
			padding: var(--space-m) var(--space-l);
			gap: var(--space-m);
		}

		.names {
			font-size: clamp(1.25rem, 1.75vw, 1.625rem);
			white-space: nowrap;
		}

		.story {
			grid-template-columns: 5fr 7fr;
			align-items: center;
			gap: var(--space-2xl);
			padding-inline: var(--space-l);
		}
	}

	@media (min-width: 75rem) {
		.hero {
			--photo-col: 55vw;
		}
	}
</style>
