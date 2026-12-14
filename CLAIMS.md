# Claims: VCC Badges 2.0.0 (VCC-003), release 2026-12-14
Format: feature | status | tested on | evidence | limitation.

| Feature | Status | Tested on | Evidence | Limitation |
|---|---|---|---|---|
| Profile link in, badge card out (SVG) plus README snippet | shipped | 2.0.0, a live public profile, Linux, Python 3.11, 2026-12-14 | live run; examples/ | Reads an undocumented Base44 address that can change without notice |
| VCC style (default) and classic style | shipped | 2.0.0, offline | tests/test_card.py | - |
| Dark, light, or both with GitHub's theme switch | shipped | 2.0.0, offline | tests/test_card.py | The theme switch relies on GitHub's `prefers-color-scheme` support in READMEs |
| Web generator on GitHub Pages | shipped | 2.0.0, see the release notes for the live check | docs/index.html, docs/vcc-badges.js | Needs Base44 to keep allowing browser reads of public profiles (it sends `access-control-allow-origin: *` as of 2026-12-14) |
| Web generator draws exactly the CLI's card | shipped | 2.0.0, Node.js 20, every theme, 2 to 4 columns, with and without dates and milestones | tests/test_parity.py | - |
| Text in the card is escaped | shipped | 2.0.0, offline | tests/test_card.py | - |
| Windows, macOS and Linux | in CI | Python 3.10 and 3.13 on the three GitHub-hosted runners | .github/workflows/test.yml | Python 3.8 and 3.9 untested. No scheduled refresh: run it again after a new badge |
