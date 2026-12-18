// Confirmed facts about the wedding. Anything not listed here is still undecided
// and must be shown as "da definire", never invented.

export const couple = 'Francesca e Daniele';

/** Wedding day, as a calendar date. */
export const weddingDate = { year: 2027, month: 7, day: 17 } as const;

export const dateLabel = '17 · 07 · 2027';
export const dateLong = 'sabato 17 luglio 2027';

/** Ceremony start, Italian time. */
export const ceremonyTime = '15:30';

export const church = {
	name: "Chiesa di Sant'Antonio",
	place: 'Boccadasse, Genova',
	mapsUrl:
		'https://www.google.com/maps/search/?api=1&query=' +
		encodeURIComponent("Chiesa di Sant'Antonio, Boccadasse, Genova")
} as const;

/** Dinner after the ceremony. Start time not confirmed yet; the Maps search by name finds the right place. */
export const dinner = {
	name: "Villa Passo d'Oro",
	mapsUrl: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent("Villa Passo d'Oro")
} as const;

/*
 * Calendar event, in UTC (Italy is UTC+2 in July).
 * Start: the ceremony at 15:30. End: 23:30, covering the dinner (agreed with the couple).
 */
const eventStart = '20270717T133000Z';
const eventEnd = '20270717T213000Z';

const eventTitle = `Matrimonio di ${couple}`;
const eventLocation = `${church.name}, ${church.place}`;
const eventDetails = `Cerimonia alle ${ceremonyTime} nella ${church.name}, a Boccadasse. A seguire, la cena a ${dinner.name}.`;

export const googleCalendarUrl =
	'https://calendar.google.com/calendar/render?' +
	new URLSearchParams({
		action: 'TEMPLATE',
		text: eventTitle,
		dates: `${eventStart}/${eventEnd}`,
		location: eventLocation,
		details: eventDetails
	}).toString();

const escapeIcs = (text: string) => text.replace(/[\;,]/g, (match) => `\\${match}`);

export const icsContent = [
	'BEGIN:VCALENDAR',
	'VERSION:2.0',
	'PRODID:-//Francesca e Daniele//Matrimonio//IT',
	'CALSCALE:GREGORIAN',
	'BEGIN:VEVENT',
	'UID:matrimonio-francesca-daniele-20270717',
	'DTSTAMP:20261218T000000Z',
	`DTSTART:${eventStart}`,
	`DTEND:${eventEnd}`,
	`SUMMARY:${escapeIcs(eventTitle)}`,
	`LOCATION:${escapeIcs(eventLocation)}`,
	`DESCRIPTION:${escapeIcs(eventDetails)}`,
	'END:VEVENT',
	'END:VCALENDAR',
	''
].join('\r\n');

/** Whole days from `now` until the wedding day, in Italian time. */
export const daysUntilWedding = (now: Date) => {
	const romeToday = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Rome' }).format(now);
	const [year, month, day] = romeToday.split('-').map(Number);
	const today = Date.UTC(year, month - 1, day);
	const wedding = Date.UTC(weddingDate.year, weddingDate.month - 1, weddingDate.day);
	return Math.round((wedding - today) / 86_400_000);
};

export type NavItem = {
	href: string;
	label: string;
	/** Not open yet: shown, but not a link. */
	upcoming?: string;
};

export const nav: NavItem[] = [
	{ href: '/storia', label: 'La nostra storia' },
	{ href: '/programma', label: 'Programma' },
	{ href: '/lista-nozze', label: 'Lista nozze' },
	{ href: '/rsvp', label: 'RSVP', upcoming: 'Apre presto' }
];
