# scripts

## Overview

Checks that keep the public dayglass.io pages honest and working. The site is
plain static files, so these scripts read the pages in this repo (or the live
site) and fail on a broken release link, a retired price, an unapproved Stripe
link, or a claim the shipped app does not support. The `Public release links`
workflow runs the first two; the click audit is run by hand or by the
`verify` skill.

## Interface

| Script | What it does | Entry point |
| --- | --- | --- |
| `check_public_release_links.py` | Fails if `index.html`, `pricing.html` or `llms.txt` carry a retired price or version, a Stripe link other than Dayglass's own, if a download link is not the latest `Dayglass.dmg` or returns an error, or if `index.html` lacks the three checkout links or the current prices | `check_public_release_links.py:main` |
| `check_site_claims.py` | Fails if any public page carries a banned claim; `--base https://dayglass.io` checks the live pages | `check_site_claims.py:main`, `check_site_claims.py:find_banned` |
| `click_audit.py` | Clicks every link and button in headless Chromium at phone and desktop widths and prints where each lands; `--base` | `click_audit.py:audit`, `click_audit.py:main` |

## Invariants

- The banned lists (`check_public_release_links.py:BANNED`, `check_site_claims.py:BANNED`) only grow when a claim is retired. To get a page green, fix the page copy; never delete an entry.
- Only the three links in `check_public_release_links.py:ALLOWED_CHECKOUT` may appear. Change them together with the prices in `CLAUDE.md`.
- Only pages in `check_site_claims.py:PAGES` are checked, so add a new page with product claims there. New pages also go in `sitemap.xml`, and in `llms.txt` if they matter to AI search (`CLAUDE.md`).
- Stripe checkout is never opened in a browser: `click_audit.py` aborts requests to `click_audit.py:STRIPE` hosts (and analytics hosts) and checks those links with a plain HTTP request.

## Side Effects

- `check_public_release_links.py:_head` sends one HTTP HEAD request to the latest `Dayglass.dmg` download. Stripe links are only matched as text.
- `check_site_claims.py --base` fetches the live pages.
- `click_audit.py:serve` starts a local HTTP server for this folder, launches headless Chromium (needs Python Playwright), and sends GET requests to the Stripe links.
- None of them write files.

## Verification

- Run: `python3 scripts/check_site_claims.py && python3 scripts/check_public_release_links.py`
- Full site check: the `verify` skill (`.claude/skills/verify/SKILL.md`).
