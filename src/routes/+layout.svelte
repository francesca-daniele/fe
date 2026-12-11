<script lang="ts">
	import '@fontsource/ms-madi/400.css';
	import '@fontsource-variable/bodoni-moda';
	import '@fontsource-variable/jost';
	import '../app.css';
	import SiteFooter from '#lib/components/SiteFooter.svelte';
	import SiteHeader from '#lib/components/SiteHeader.svelte';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<a class="skip label" href="#contenuto">Vai al contenuto</a>
<SiteHeader />
<main id="contenuto">
	{@render children()}
</main>
<SiteFooter />

<style>
	.skip {
		position: absolute;
		left: var(--space-m);
		top: -4rem;
		z-index: 20;
		padding: var(--space-s) var(--space-m);
		background: var(--ink);
		color: var(--paper);
		text-decoration: none;
	}

	.skip:focus {
		top: var(--space-s);
	}
</style>
