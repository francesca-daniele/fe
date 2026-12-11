---
version: 1
slug: "src-routes-page-svelte"
primary_target: "src/routes/+page.svelte"
related_targets: []
---

# Home (src/routes/+page.svelte)

- **Mode:** Persuade. Launch phase is "save the date".
- **Audience:** wedding guests (100–150, Genova / Cogoleto / Sardegna, all ages), arriving from the Save the Date on a phone.
- **Job:** know date + church in seconds, put the date in the calendar, skim the couple's story, see what the site will hold.
- **Primary action:** "Aggiungi al calendario" (Google Calendar link + downloadable .ics for Apple/Outlook).
- **Hub:** Storia, Programma, Viaggio e alloggi, Lista nozze, RSVP. RSVP shows "Apre presto" and is not clickable until the backend exists. Pages that are not written yet exist as honest "in preparazione" pages, never dead links.
- **Constraints:** Italian only; WCAG 2.2 AA; large text for older guests; SvelteKit + adapter-static, fully prerendered, Cloudflare CDN; images via @sveltejs/enhanced-img; fonts self-hosted via @fontsource.
- **Truth:** undecided facts show "da definire"; story copy is a placeholder for the couple; no photos or name of Filippo for now.
- **Pending assets:** full-resolution New York photo (currently cropped from the Save the Date card, ~950 px wide).
- **Craft bar:** Zola and Withjoy at their most refined.

## Direction contract

- **THESIS:** The Save the Date card, continued online and made useful: the classic wedding site played straight, at full craft. It refuses template filler: no stock florals, gold glitter, monograms nobody asked for, or pomp around the countdown.
- **OWN-WORLD:** Paper-white ground and near-black ink, as on the card, with one warm stone tone for hairlines and quiet text. Black-and-white photography throughout, colour photos included, so the set reads as one. A thin signature script only for "Save the Date" and a few headings. Names, dates and section titles in a high-contrast Italian modern serif, in widely spaced capitals. Body and UI in a clean geometric sans at a generous size. Square-cornered, flat components with hairline rules; the buttons are solid ink.
- **STORY:** The guest sees whose wedding it is, when and where. They add it to their calendar, read three lines about New York to Boccadasse, see the pages to come, and know the RSVP opens soon.
- **FIRST VIEWPORT:** Desktop: a slim centred nav, then a full-height split. The left half is the New York photo. The right half is a centred stack: script "Save the Date", FRANCESCA E DANIELE, 17 · 07 · 2027, sabato · Chiesa di Sant'Antonio, Boccadasse, Genova, the "Aggiungi al calendario" button, then the countdown in small spaced capitals. Mobile (390×844): a compact bar, the photo at ~42vh, then the same stack with the button above the fold.
- **FORM:** the category standard (the user took the standing exit, "The usual"), executed straight; seed:baa30fe8415d7918
- **FINISH:** "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

Signature interaction: the calendar button opens a small inline menu (Google Calendar / Apple e Outlook). Motion: one authored moment on load, where the script "Save the Date" writes itself in left to right and the stack settles beneath it. It is skipped under prefers-reduced-motion.

## Open decisions (do not invent)

Ceremony time, reception venue, dress code, RSVP deadline, gift details, accommodation list, story text, domain.
