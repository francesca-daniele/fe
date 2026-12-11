<script lang="ts">
	import { couple, dateLabel } from '#lib/wedding.ts';
</script>

<footer class="footer">
	<p class="caps names">{couple}</p>
	<p class="caps date">{dateLabel}</p>
</footer>

<style>
	.footer {
		display: grid;
		justify-items: center;
		gap: var(--space-xs);
		padding: var(--space-xl) var(--space-m) var(--space-l);
		border-top: 1px solid var(--rule);
		text-align: center;
	}

	.names {
		font-size: 0.9375rem;
	}

	.date {
		font-size: 0.875rem;
		color: var(--stone);
	}
</style>
