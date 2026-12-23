# SystGrid register — UI prototype

A clickable front-end prototype of SystGrid Solutions Private Limited's internal client register:
one place listing every client, what each has running, what they pay and until when, checked
against Zoho Books.

**Open it:** https://pushkalkapoor6-byte.github.io/systgrid-register/

Choose one of five people from **Change** in the top bar and the tool shows only that person's
screens, with a guided walkthrough written for their job. Seventeen screens across Win, Start,
Serve, Bill and End, with approval gates, state badges, light and dark modes and a phone view.

## This is a prototype

Every client, person and figure in it is invented. Money thresholds appear as `₹[threshold]`
until the real figures are agreed. Nothing here is connected to Zoho Books or to any live system —
it is a design prototype for review, not a working tool.

## Files

| File | What it is |
|---|---|
| `index.html` | Page shell and markup |
| `style.css` | All styling, including the dark theme and phone view |
| `app.js` | Screen definitions, walkthrough copy, and the rendering engine |

Pure HTML, CSS and JavaScript. No build step and no dependencies — open `index.html` in a
browser and it runs.

## Turning on the link

If the address above does not load yet, GitHub Pages has not been switched on for this
repository. **Settings → Pages → Source: Deploy from a branch → Branch: `main` / `(root)` → Save.**
It takes about a minute to go live.

---

Prepared by Pushkal &amp; Arun for SystGrid Solutions Private Limited.
