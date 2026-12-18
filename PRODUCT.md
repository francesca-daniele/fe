# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

- **Framework:** SvelteKit (Svelte), building a fully static site with `@sveltejs/adapter-static`. Every page is prerendered and there is no SSR and no server routes, by the user's choice.
- **Hosting:** Cloudflare Workers static assets (free tier), deployed by GitHub Actions with Wrangler: pushes to `main` go to production and pull requests get a preview URL. The site lives on a free `workers.dev` URL until a domain is chosen, and is kept out of search engines (robots.txt, noindex meta, `X-Robots-Tag`).
- **RSVP:** client-side. The prerendered RSVP page talks to the couple's separate backend (planned, not built yet; this repo is `fe`) through browser `fetch` calls.
- **Open decision:** where the backend's API lives and how guests authenticate. The preferred setup is a subdomain of the site's domain (e.g. `api.<domain>`), so session cookies stay same-site; this needs CORS with credentials.

## Users

- **Primary: wedding guests** (about 50 to 60 people). Almost all of them live in Genova; one family comes from Turin. They open the site from the invitation or a shared link, mostly on their phones, to:
  - find the essential event information (date, time, church, dinner venue, directions)
  - confirm whether they are attending (RSVP)
  - find the gift list or contribution details
- Guests range widely in age and digital confidence, from young friends to grandparents.
- **Secondary: Francesca and Daniele**, who need accurate RSVP data (attendance, dietary needs, companions) to plan the day.

## Product Purpose

The wedding website of Francesca and Daniele. It gives every guest one trustworthy place for everything they need before the day, and it collects RSVPs. Success means guests confirm without phoning the couple, arrive at the right place at the right time, and get a feel for the couple from the site.

## Positioning

It is personal, not a template. The site is built around Francesca and Daniele's own photos and story and around Genova and Boccadasse, the place where the wedding happens. Their story runs from a proposal in New York, made while Francesca was pregnant, to a wedding in Boccadasse with their son.

## Operating Context

- Guests often arrive from the printed/digital "Save the Date" card (`material/wedding-invitation-card.jpg`), which reads "Save the Date · FRANCESCA E DANIELE · 17.07.2027".
- Mobile-first: guests use phones, on the move and outdoors; some are older readers.
- Guests come back to the site several times: first to RSVP, then for logistics in the weeks before, then for directions on the day itself.

## Capabilities and Constraints

- **Language:** Italian only.
- **Event facts (confirmed):**
  - Date: sabato 17 luglio 2027.
  - Ceremony: a Christian (church) wedding at 15:30 at the Chiesa di Sant'Antonio in Boccadasse, Genova.
  - Dinner: at Villa Passo d'Oro, the same day, after the ceremony (afternoon/evening; exact time not decided). The site links to it with a Google Maps search by name, which the user has confirmed finds the right place.
  - Guest count: about 50 to 60.
- **Required sections:**
  - event information
  - RSVP form
  - gift registry / contribution
- **No travel and accommodation section:** guests are local, so the site has none (decided 2026-12-18).
- **Site structure:** the home page is a hub. It welcomes guests and links to dedicated pages (story, program, gifts, RSVP).
- **Launch phase:** the site launches as a "save the date". The RSVP opens later, once the backend exists.
- **RSVP:** sits behind guest authentication, provided by the couple's own backend (planned, contract not defined yet).
  - The home page shows only an entry point (button or card) to it.
  - After logging in, a guest confirms or declines on a dedicated page.
  - The guest also gives the number of attendees, food intolerances and the number of children.
- **Open decisions (do not invent):**
  - dinner start time
  - dress code
  - RSVP deadline and any further fields
  - how guests log in (personal code, link, email…)
  - gift registry type and IBAN/details
  - domain
  - backend API contract

## Brand Commitments

- Names are written "Francesca e Daniele" (Italian "e", as on the invitation).
- The invitation is **not binding**, but it hints at the style the couple likes: a black-and-white photograph, a handwritten script for "Save the Date", widely letter-spaced capitals for the names, and a dotted date (17.07.2027). Treat it as a taste reference, not a system to copy.
- **Chosen direction (2026-12-11):** the classic wedding-site look, played straight. It is a white page with script and spaced capitals and black-and-white photography. The craft bar is Zola and Withjoy at their most refined: clean, practical and clearly navigable. Use no quirky or concept-driven treatment.

## Evidence on Hand

- `../material/wedding-invitation-card.jpg`: the Save the Date card.
- `../material/photos/IMG-20261212-WA0001.jpg`: the uncropped New York photo from the card (1440×1988, colour, a WhatsApp copy). It shows Daniele kneeling with the ring while Francesca, pregnant, covers her face. It is used as the home page hero.
- `../material/photos/`: 18 further couple photos. The set is incomplete and more have been requested. The folder mixes:
  - professional shots (`SAO*`, `eDSC_*`, `DSC_8420`): mostly portrait and some landscape, colour and B&W, from weddings they attended as guests
  - phone photos (`IMG_*`): landscape, including Genova seaside settings
  - Originals are 4 to 17 MB and must be resized and compressed before use on the web.
- Some photos (e.g. `IMG_2625`) include their son, Filippo. **Decided (2026-12-18):** the site may name Filippo, but must never show photos of him.
- **Story facts (confirmed):** Daniele proposed to Francesca in New York while she was pregnant with Filippo. The Save the Date photo was taken there, on the Brooklyn waterfront facing the Manhattan skyline.
- `../material/la-nostra-storia.md`: the couple's own story text (they met as colleagues in an office in 2022; trips; the proposal in New York; Filippo's arrival). It is published verbatim on the Storia page, with a short excerpt on the home page.
- No FAQ, detailed schedule or gift details exist yet. Do not fabricate them; use clearly marked placeholders.

## Product Principles

1. **Information before ornament.** A guest must find the date, place, time and RSVP within seconds on a phone.
2. **Personal, never generic.** Their photos, their city and their words carry the site. No stock imagery or template filler.
3. **Readable for every guest.** Grandparents and young friends alike must manage to read, navigate and RSVP without help.
4. **Truthful placeholders.** Unknown details are marked as "da definire", never invented.

## Accessibility & Inclusion

Target WCAG 2.2 AA. Use generous text sizes and contrast for older guests, large touch targets, and a simple RSVP form that works with screen readers and gives clear error messages in Italian.
