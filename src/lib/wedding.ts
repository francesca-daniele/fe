// Confirmed facts about the wedding. Anything not listed here is still undecided
// and must be shown as "da definire", never invented.

export const couple = 'Francesca e Daniele';

/** Wedding day, as a calendar date (no time yet: the ceremony time is undecided). */
export const weddingDate = { year: 2027, month: 7, day: 17 } as const;

export const dateLabel = '17 · 07 · 2027';
export const dateLong = 'sabato 17 luglio 2027';

export const church = {
	name: "Chiesa di Sant'Antonio",
	place: 'Boccadasse, Genova',
	mapsUrl:
		'https://www.google.com/maps/search/?api=1&query=' +
		encodeURIComponent("Chiesa di Sant'Antonio, Boccadasse, Genova")
} as const;

const pad = (value: number) => String(value).padStart(2, '0');

const toCalendarDate = ({ year, month, day }: { year: number; month: number; day: number }) =>
	`${year}${pad(month)}${pad(day)}`;

/** All-day event: the ceremony time is not decided yet. */
const startDate = toCalendarDate(weddingDate);
const endDate = toCalendarDate({ ...weddingDate, day: weddingDate.day + 1 });

const eventTitle = `Matrimonio di ${couple}`;
const eventLocation = `${church.name}, ${church.place}`;
const eventDetails = 'Orari e dettagli su questo sito, appena saranno definiti.';

export const googleCalendarUrl =
	'https://calendar.google.com/calendar/render?' +
	new URLSearchParams({
		action: 'TEMPLATE',
		text: eventTitle,
		dates: `${startDate}/${endDate}`,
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
	'DTSTAMP:20261212T000000Z',
	`DTSTART;VALUE=DATE:${startDate}`,
	`DTEND;VALUE=DATE:${endDate}`,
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
	{ href: '/viaggio', label: 'Viaggio e alloggi' },
	{ href: '/lista-nozze', label: 'Lista nozze' },
	{ href: '/rsvp', label: 'RSVP', upcoming: 'Apre presto' }
];
