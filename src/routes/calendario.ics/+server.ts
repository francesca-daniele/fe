import { icsContent } from '#lib/wedding.ts';

// Prerendered at build time into a static .ics file.
export const prerender = true;

export const GET = () =>
	new Response(icsContent, {
		headers: {
			'Content-Type': 'text/calendar; charset=utf-8',
			'Content-Disposition': 'attachment; filename="francesca-e-daniele.ics"'
		}
	});
