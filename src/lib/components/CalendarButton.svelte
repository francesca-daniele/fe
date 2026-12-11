<script lang="ts">
	import { googleCalendarUrl } from '#lib/wedding.ts';

	import { tick } from 'svelte';

	let open = $state(false);
	let root: HTMLDivElement | undefined = $state();
	let trigger: HTMLButtonElement | undefined = $state();
	let options: HTMLUListElement | undefined = $state();

	const toggle = async () => {
		open = !open;
		if (!open) return;
		// On phones the list opens in the flow under the button; bring it fully into view.
		await tick();
		const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		options?.scrollIntoView({ block: 'nearest', behavior: reduceMotion ? 'auto' : 'smooth' });
	};

	const onWindowClick = (event: MouseEvent) => {
		if (open && root && !root.contains(event.target as Node)) open = false;
	};

	const onKeydown = (event: KeyboardEvent) => {
		if (event.key !== 'Escape' || !open) return;
		const focusWasInside = root?.contains(document.activeElement) ?? false;
		open = false;
		if (focusWasInside) trigger?.focus();
	};
</script>

<svelte:window onclick={onWindowClick} onkeydown={onKeydown} />

<div class="calendar" bind:this={root}>
	<button
		bind:this={trigger}
		class="button"
		type="button"
		aria-expanded={open}
		aria-controls="calendar-options"
		onclick={toggle}
	>
		<svg class="icon" viewBox="0 0 20 20" aria-hidden="true">
			<rect x="2.5" y="4" width="15" height="13.5" fill="none" stroke="currentColor" />
			<path d="M2.5 8h15M6.5 2v4M13.5 2v4" fill="none" stroke="currentColor" />
		</svg>
		Aggiungi al calendario
	</button>

	<ul id="calendar-options" class="options" role="list" hidden={!open} bind:this={options}>
		<li>
			<a href={googleCalendarUrl} target="_blank" rel="noopener noreferrer" onclick={() => (open = false)}>
				Google Calendar
				<span class="hint">si apre in una nuova scheda</span>
			</a>
		</li>
		<li>
			<a href="/calendario.ics" download onclick={() => (open = false)}>
				Apple, Outlook e altri
				<span class="hint">scarica il file .ics</span>
			</a>
		</li>
	</ul>
</div>

<style>
	.calendar {
		position: relative;
		display: inline-block;
	}

	.icon {
		width: 1.125rem;
		height: 1.125rem;
		stroke-width: 1.25;
	}

	/* Phones: the list opens in the flow, under the button. */
	.options {
		margin-top: var(--space-xs);
		scroll-margin-bottom: var(--space-l);
		width: 100%;
		background: var(--paper);
		border: 1px solid var(--ink);
		box-shadow: 0 18px 40px -12px rgb(22 22 22 / 0.25);
		text-align: left;
		animation: drop 260ms var(--ease-out);
	}

	.options[hidden] {
		display: none;
	}

	.options li + li {
		border-top: 1px solid var(--rule);
	}

	.options a {
		display: grid;
		gap: 0.1rem;
		padding: var(--space-s) var(--space-m);
		min-height: 3.25rem;
		text-decoration: none;
		font-weight: 500;
	}

	.options a:hover {
		background: var(--mist);
	}

	.hint {
		font-size: 0.875rem;
		font-weight: 400;
		color: var(--stone);
	}

	@keyframes drop {
		from {
			opacity: 0;
			translate: 0 -6px;
		}
	}

	/* Wider screens: a small menu floating under the button. */
	@media (min-width: 62rem) {
		.options {
			position: absolute;
			z-index: 5;
			top: calc(100% + var(--space-xs));
			left: 50%;
			translate: -50% 0;
			margin-top: 0;
			min-width: 100%;
			width: max-content;
			animation-name: drop-centred;
		}
	}

	@keyframes drop-centred {
		from {
			opacity: 0;
			translate: -50% -6px;
		}
	}
</style>
