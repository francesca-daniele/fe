<script lang="ts">
	import { page } from '$app/state';
	import { couple, nav } from '#lib/wedding.ts';

	let menuOpen = $state(false);

	const closeMenu = () => {
		menuOpen = false;
	};

	const onKeydown = (event: KeyboardEvent) => {
		if (event.key === 'Escape') closeMenu();
	};

	const isCurrent = (href: string) => page.url.pathname === href;
</script>

<svelte:window onkeydown={onKeydown} />

<header class="header">
	<div class="bar">
		<a class="home" href="/" onclick={closeMenu}>
			<span class="caps">{couple}</span>
		</a>

		<button
			class="toggle label"
			type="button"
			aria-expanded={menuOpen}
			aria-controls="site-nav"
			onclick={() => (menuOpen = !menuOpen)}
		>
			<span class="toggle-lines" aria-hidden="true"></span>
			{menuOpen ? 'Chiudi' : 'Menu'}
		</button>

		<nav id="site-nav" class="nav" class:open={menuOpen} aria-label="Sezioni del sito">
			<ul role="list">
				{#each nav as item (item.href)}
					<li>
						{#if item.upcoming}
							<span class="link label upcoming">
								{item.label}
								<span class="badge">{item.upcoming}</span>
							</span>
						{:else}
							<a
								class="link label"
								href={item.href}
								aria-current={isCurrent(item.href) ? 'page' : undefined}
								onclick={closeMenu}>{item.label}</a
							>
						{/if}
					</li>
				{/each}
			</ul>
		</nav>
	</div>
</header>

<style>
	.header {
		position: sticky;
		top: 0;
		z-index: 10;
		background: color-mix(in srgb, var(--paper) 94%, transparent);
		backdrop-filter: saturate(1.2) blur(10px);
		border-bottom: 1px solid var(--rule);
	}

	.bar {
		max-width: var(--page);
		margin-inline: auto;
		min-height: var(--header-h);
		padding-inline: var(--space-m);
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-m);
	}

	.home {
		text-decoration: none;
		font-size: 0.875rem;
		white-space: nowrap;
	}

	.home .caps {
		letter-spacing: 0.26em;
	}

	.toggle {
		display: inline-flex;
		align-items: center;
		gap: var(--space-s);
		min-height: 2.75rem;
		padding: 0 var(--space-xs);
		background: none;
		border: 0;
		color: var(--ink);
		cursor: pointer;
	}

	.toggle-lines {
		width: 1.25rem;
		height: 0.5rem;
		border-block: 1px solid currentColor;
	}

	.nav {
		position: absolute;
		inset: 100% 0 auto 0;
		background: var(--paper);
		border-bottom: 1px solid var(--rule);
		padding: var(--space-xs) var(--space-m) var(--space-l);
		display: none;
	}

	.nav.open {
		display: block;
	}

	.nav ul {
		display: grid;
	}

	.link {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-m);
		min-height: 3.5rem;
		border-bottom: 1px solid var(--rule);
		text-decoration: none;
		font-size: 0.9375rem;
	}

	a.link[aria-current='page'] {
		text-decoration: underline;
		text-underline-offset: 0.45em;
	}

	.upcoming {
		color: var(--stone);
		cursor: default;
	}

	.badge {
		font-size: 0.75rem;
		letter-spacing: 0.12em;
		border: 1px solid var(--rule);
		padding: 0.2rem 0.5rem;
		white-space: nowrap;
	}

	@media (min-width: 62rem) {
		.bar {
			flex-direction: column;
			justify-content: center;
			gap: var(--space-2xs);
			padding-block: var(--space-s) var(--space-xs);
		}

		.toggle {
			display: none;
		}

		.nav,
		.nav.open {
			position: static;
			display: block;
			padding: 0;
			border: 0;
			background: none;
		}

		.nav ul {
			display: flex;
			align-items: center;
			justify-content: center;
			gap: var(--space-l);
		}

		.link {
			min-height: 2.75rem;
			border: 0;
			font-size: 0.8125rem;
			gap: var(--space-xs);
		}

		a.link:hover {
			text-decoration: underline;
		}

		.badge {
			font-size: 0.6875rem;
		}
	}
</style>
