# Blue Hour Divers - bilingual landing page (Arabic / English)

A landing page for a diving school in Dahab that switches between Arabic and English.

**Portfolio concept demo, not client work.** Built as a sample of front-end work with ; there is no client behind it and no real business using it. It is a web page that also works at phone width, not a native mobile app.

## What it does

- One button swaps every string on the page
- The whole layout flips to RTL for Arabic and back for English
- The language choice is remembered on the next visit
- Booking form validates name, phone and date, and refuses past dates
- Price table, three trip cards and a next-boat card

## How it is built

HTML, CSS and JavaScript. Arabic copy is written in Egyptian dialect, not machine MSA. The brand is fictional.

No frameworks, no build step, no dependencies: open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

## Files

```
index.html   markup, with data-i18n keys on every string
style.css    styles, including the RTL rules
script.js    translation table, language switch and form validation
```
