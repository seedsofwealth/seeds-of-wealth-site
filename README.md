# Seeds of Wealth: Website (static HTML/CSS/JS)

The code behind seedsofwealth.ca. Plain files, no page builder: edit them directly (or ask
Claude Code to) and publish by committing to GitHub. Hostinger deploys `main` automatically.

## What's in here

- `index.html`, `about.html`, `programs.html`, `join.html`, `contact.html`, `donate.html`
  (the "Support" page), `terms.html`, `privacy-policy.html`, `404.html`
- `assets/css/style.css`: all styling; `assets/js/main.js`: menu + form handling
- `assets/fonts/`: self-hosted fonts (no Google Fonts requests)
- `assets/images/`: `logo.png` (icon), `logo-full.png` (icon + wordmark), `og-image.*` (social
  share card), `sapling.jpg` (stock photo)
- `.htaccess` (security headers, caching, 404 page), `robots.txt`, `sitemap.xml`

## How things work

- **Forms.** The volunteer (`join.html`) and contact (`contact.html`) forms send responses to two
  Google Forms in the info@ Google account ("Seeds of Wealth - Volunteer Sign-up" and
  "Seeds of Wealth - Contact"). Email notifications for new responses are switched on. The form
  IDs and field IDs are in the `<form action>` and `name="entry...."` attributes. if a Google
  Form's questions change, update the matching `entry` IDs.
- **Online donations (Zeffy).** Not live yet. `donate.html` shows "Online giving is opening
  soon" with an email button. Once the Zeffy bank account is linked and the campaign is ready,
  replace that box with a button linking to the Zeffy campaign URL
  (`https://www.zeffy.com/en-CA/donation-form/seeds-of-wealth-donations`).
- **Cache-busting.** When you change `style.css` or `main.js`, bump the `?v=` number on their links in
  every page so visitors get the new file right away.
- **Pilot numbers** (12 youth, 6 sessions, 8 of 12 youth answered the survey, all 8 would recommend it, 2 cohorts) appear on the
  home and about pages. Update them when new cohort results are available.
- **Upcoming cohorts** (Cohort 3 at BGC Durham in Oshawa, Feb or Mar 2027; Cohort 4, fall 2027)
  appear on home, about, programs, funders and donate. Update when dates are confirmed.
- **Photos.** Only one neutral stock photo is used (`sapling.jpg`, with a "stock photograph"
  caption). Replace with real program photos once BGC Durham's consent forms cover publicity use.

## Publishing

Commit changes to the `main` branch of github.com/seedsofwealth/seeds-of-wealth-site. Hostinger
(hPanel > the site > Git) auto-deploys within about a minute. Only publish what belongs on the
public website: the `grants/` and `sponsorship/` folders below are internal tools and are
intentionally **not** deployed.

## Grant workflow support

There are two ways to use this. they're independent of each other, so pick whichever
fits how you work (or use both, they just don't sync automatically).

### The app (`grants/app.html`): recommended

A self-contained page: paste a funder's guidelines, click Generate, and it produces a
requirements summary, an eligibility checklist, and a draft application, all in your
browser. Open it directly (`grants/app.html`) or, once this is published, at
`seedsofwealth.ca/grants/app.html`. It's not linked from the public nav; it's marked
`noindex` and meant for internal use only, but the URL isn't secret, so don't put
anything you wouldn't want a stranger to see in it.

- **Needs your own Anthropic API key** (console.anthropic.com): enter it once under
  "API key & model settings"; it's stored only in that browser's local storage, and
  usage is billed to your account. Don't do this on a shared/public computer.
- The **Org Profile** and **Answer Bank** tabs hold the same source-of-truth info as
  the `grants/*.md` files below, seeded with the same content, but they're editable
  independently, stored in browser local storage. Edits in the app don't write back to
  the `.md` files, and vice versa, so treat one as your primary copy.
- Everything (funders, profile edits, answer bank) lives in that browser's local
  storage only. it won't show up in git, and clearing browser data or switching
  browsers/devices loses it. Use "Copy as Markdown" / "Download .md" per funder to keep
  a durable copy of anything important.

### The `claude` skill (`.claude/skills/grants/`): for terminal use

Same idea, run conversationally: `cd` into this repo, run `claude`, and ask things like
"summarize this grant: [paste guidelines]", and it reads/writes `grants/org-profile.md`,
`grants/repeat-questions.md`, and `grants/funders/<slug>/` as real files in the repo
(so they do show up in git, unlike the app's local-storage data).

### Either way

`grants/org-profile.md` (and the app's Org Profile tab) currently has several
`[NEEDS INPUT]` gaps: budget figures, ED bio, CRA registration number, etc. Fill those
in as they become available; they directly limit how strong a draft either tool can
produce, and both are instructed to flag gaps rather than invent numbers.

## Notes

- Content reflects the October 18, 2026 Organization Overview & Case for Support: only Digital
  Wealth 101 has been delivered; other programs are labelled "designed" or "in development".
- Cohort 1 ran for ages 14-17 (not 10-17 as some older one-pagers say).
