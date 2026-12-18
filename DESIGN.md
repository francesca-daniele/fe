---
name: Francesca e Daniele
description: The Save the Date card, continued online and made useful.
colors:
  paper: "#ffffff"
  mist: "#f4f4f2"
  ink: "#161616"
  ink-soft: "#3a3835"
  stone: "#6b645c"
  rule: "#d9d5cf"
typography:
  script:
    fontFamily: "'Ms Madi', 'Snell Roundhand', cursive"
    fontSize: "clamp(3.75rem, 15vw, 6rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0"
  script-section:
    fontFamily: "'Ms Madi', 'Snell Roundhand', cursive"
    fontSize: "clamp(3rem, 10vw, 4.5rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0"
  display-caps:
    fontFamily: "'Bodoni Moda Variable', 'Bodoni Moda', 'Bodoni 72', Didot, Georgia, serif"
    fontSize: "clamp(1.0625rem, 4.6vw, 1.75rem)"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "0.32em"
  title-caps:
    fontFamily: "'Bodoni Moda Variable', 'Bodoni Moda', 'Bodoni 72', Didot, Georgia, serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1.6
    letterSpacing: "0.24em"
  body:
    fontFamily: "'Jost Variable', 'Jost', 'Avenir Next', system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0"
  label:
    fontFamily: "'Jost Variable', 'Jost', 'Avenir Next', system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.6
    letterSpacing: "0.16em"
rounded:
  none: "0px"
spacing:
  2xs: "0.25rem"
  xs: "0.5rem"
  s: "0.75rem"
  m: "1.25rem"
  l: "2rem"
  xl: "3.25rem"
  2xl: "clamp(4.5rem, 9vw, 8rem)"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.85rem 1.75rem"
    height: "3.25rem"
  button-primary-hover:
    backgroundColor: "{colors.ink-soft}"
    textColor: "{colors.paper}"
  button-quiet:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.85rem 1.75rem"
    height: "3.25rem"
  button-quiet-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  status-badge:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.stone}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.2rem 0.5rem"
  hub-row:
    backgroundColor: "{colors.mist}"
    textColor: "{colors.ink}"
    padding: "{spacing.l} {spacing.xs}"
  calendar-menu:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "{spacing.s} {spacing.m}"
---

# Design System: Francesca e Daniele

## Overview

**Creative North Star: "The Card, Continued"**

This is the category standard, the classic wedding site played straight, chosen deliberately by the couple as "The usual". It is not a concept piece and it does not try to be. The craft bar is Zola and Withjoy at their most refined: a white page, a handwritten script, a high-contrast serif set in widely spaced capitals, black-and-white photography, clean navigation and practical information first. The Save the Date card is the taste reference: the site reads as that card opened up and made useful.

Everything stays on paper and ink. Paper-white ground, near-black ink, and one warm stone tone for hairlines and quiet text. Every photograph is rendered black and white, colour originals included, so the set reads as one album. Components are square-cornered and flat, separated by hairline rules rather than boxes and shadows. The one authored motion is the script "Save the Date" writing itself in from left to right on load while the stack settles beneath it.

The world refuses template filler: no stock florals, gold glitter, invented monograms, or pomp around the countdown.

**Key Characteristics:**
- Paper, ink and stone only; no accent hue.
- Three voices: thin script for a few headings, spaced Bodoni capitals for names, dates and section names, Jost for everything you read or press.
- Black-and-white photography throughout.
- Square corners, hairline rules, solid ink buttons.
- Centred, symmetrical compositions, as on a printed card.

## Colors

A monochrome stationery palette: white paper, black ink, and one warm grey that does all the quiet work.

### Primary
- **Card Ink** (#161616): text, solid buttons, the top rule of a list, focus rings, selection background.
- **Soft Ink** (#3a3835): secondary reading text (venue line, hub descriptions, intros) and the primary button's hover.

### Neutral
- **Paper** (#ffffff): the page ground and the text on ink.
- **Mist** (#f4f4f2): the one tinted band (the hub section), photo placeholders, menu-option hover.
- **Stone** (#6b645c): quiet text, the countdown, hints, "upcoming" states and the footer date (5.9:1 on paper).
- **Hairline** (#d9d5cf): rules between sections and rows, badge and panel borders.

### Named Rules
**The Paper and Ink Rule.** No hue enters the interface. Emphasis comes from ink weight, scale and spacing, never from an accent colour.

**The One Album Rule.** Every photograph is shown in black and white (`grayscale(1) contrast(1.04)`), whatever its source, so the set reads as one.

## Typography

**Script Font:** Ms Madi (fallback Snell Roundhand, cursive). A thin hand that belongs to the card; used only for "Save the Date", section titles, page titles and the closing line.
**Display Font:** Bodoni Moda (fallback Bodoni 72, Didot, Georgia). A high-contrast Italian modern serif, always in uppercase with wide tracking.
**Body Font:** Jost (fallback Avenir Next, system-ui). A clean geometric sans at a generous size for older readers.

### Hierarchy
- **Script** (400, clamp(3.75rem, 15vw, 6rem), line-height 1): "Save the Date" and the closing "Vi aspettiamo".
- **Script section** (400, clamp(3rem, 10vw, 4.5rem), line-height 1): section titles and stub page titles.
- **Display caps** (500, clamp(1.0625rem, 4.6vw, 1.75rem), tracking 0.32em): the couple's names and the dotted date (17 · 07 · 2027).
- **Title caps** (500, 1rem, tracking 0.24em): row names in the hub list; the header wordmark at 0.875rem and 0.26em.
- **Body** (400, 1.125rem, line-height 1.6, measure 36rem): all reading text.
- **Label** (500, 0.875rem, uppercase, tracking 0.16em): buttons, navigation links, status badges, the countdown, text links such as "Leggi la nostra storia".

### Named Rules
**The Three Voices Rule.** Script is sentiment, capitals are facts, sans is use. Never set reading text or controls in script or Bodoni, and never set names or the date in Jost.

**The Centred Caps Rule.** Tracked capitals carry trailing space after the last letter; centred caps pull it back with a negative end margin equal to the tracking.

## Layout

Mobile first. The page is capped at 76rem and centred; reading text is capped at 36rem. Sections are separated by generous vertical space (clamp(4.5rem, 9vw, 8rem)) and a hairline rule or the mist band. The rhythm steps through 0.25, 0.5, 0.75, 1.25, 2 and 3.25rem.

One breakpoint changes the composition, at 62rem: the header becomes a centred wordmark over a centred nav row; the hero becomes a full-bleed split at the first screen's full height, with the photo column on the left (50vw, 55vw from 75rem) and the centred card stack on the right. The hero is never taller than 2.5× the photo column's width, and the photo is anchored at 44% 30%, so both people always stay in frame however it is cropped; the story becomes a 5fr/7fr text-and-photos grid. Below it the hero photo sits at 42svh with the stack beneath, and the call to action stays above the fold. Hub rows go to three columns (17rem name, description, status) from 40rem.

The header is sticky, 4.5rem tall on phones and 6.25rem on desktop; anchor scrolling is padded to clear it.

## Elevation & Depth

Flat. Surfaces are separated by tone (paper against mist) and hairline rules, not by shadow. The header uses a 94% paper wash with a light backdrop blur so content passes softly beneath it.

**Shadow Vocabulary**
- **Floating menu** (`0 18px 40px -12px rgb(22 22 22 / 0.25)`): only on the calendar menu, the one element that floats over content.

## Shapes

Square corners everywhere (0 radius). Borders are 1px: ink for buttons, the open calendar menu and the top rule of the hub list; hairline for everything else. Icons are thin line drawings (stroke 1.25) in currentColor. Photos are cropped with `object-fit: cover` into fixed frames on a mist placeholder.

## Components

### Buttons
Solid ink, square, quietly confident.
- **Primary** (`.button`): ink fill, paper text, label voice at 0.9375rem, min-height 3.25rem, padding 0.85rem 1.75rem, an optional 1.125rem line icon. Hover softens to Soft Ink over 200ms.
- **Quiet** (`.button--quiet`): transparent with an ink border and ink text; hover fills with ink.
- Focus on every control: a 2px ink outline, offset 3px.

### Calendar button (signature)
The primary button opens a small inline menu: Google Calendar, then "Apple, Outlook e altri" (.ics). On phones the menu opens in the flow under the button, full width; on desktop it floats centred beneath it with the floating-menu shadow. The panel is paper with a 1px ink border; options are separated by hairlines, 3.25rem tall, with a stone hint line under each name and a mist hover. It closes on outside click or Escape and returns focus to the trigger.

### Navigation
A sticky header with the couple's names in tracked caps. On phones a "Menu" toggle (two hairlines plus a label) drops a full-width list of 3.5rem rows separated by hairlines. On desktop the links sit in one centred row in the label voice; the current page is underlined. Pages not yet open appear in stone with a status badge.

### Status badge
A hairline-bordered rectangle in stone label text ("Apre presto"), paper filled. It marks things that exist but are not ready.

### Hub list
A list of the site's pages, opened by a 1px ink rule and separated by hairlines. Each row has a caps name, a Soft Ink description and a "Scopri" label with a thin arrow that slides 0.375rem on hover or focus. Upcoming rows are entirely stone and carry the status badge instead of the arrow.

### Countdown
One line in the label voice, stone, tabular figures ("Mancano 217 giorni"). No boxes, no ticking digits.

### Page in preparation
The stub template for pages whose details are not decided: script title, Soft Ink intro at 1.25rem, a hairline-bordered panel listing what will appear, and a quiet button back home. It keeps unknown details marked as "in preparazione", never invented.

## Do's and Don'ts

### Do:
- **Do** keep the palette to Paper (#ffffff), Mist (#f4f4f2), Card Ink (#161616), Soft Ink (#3a3835), Stone (#6b645c) and Hairline (#d9d5cf).
- **Do** render every photograph in black and white with `grayscale(1) contrast(1.04)`.
- **Do** set names, dates and place names in Bodoni capitals with wide tracking (0.24em to 0.32em).
- **Do** keep body text at 1.125rem and touch targets at least 2.75rem tall.
- **Do** separate content with 1px hairlines and the mist band, and keep corners square.
- **Do** use the solid ink button for the one primary action in a view.

### Don't:
- **Don't** use script for reading text, buttons, labels or more than one heading per section.
- **Don't** add florals, gold, glitter, monograms or any accent colour.
- **Don't** round corners or add shadows to anything that does not float.
- **Don't** dress up the countdown with boxes, large digits or animation.
- **Don't** put a small label or eyebrow above a heading; the label voice is for controls, status and the countdown.
- **Don't** add motion beyond the single load moment and small hover responses, and always honour prefers-reduced-motion.
