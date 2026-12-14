<picture>
  <source media="(prefers-color-scheme: light)" srcset="docs/assets/banner-light.svg">
  <img src="docs/assets/banner-dark.svg" alt="VCC-003 VCC Badges. Your Base44 badges, on your GitHub profile." width="100%">
</picture>

<p align="center">
  <code>VCC-003</code> &nbsp;.&nbsp; <code>2.0.0</code> &nbsp;.&nbsp; <code>MIT</code> &nbsp;.&nbsp; <code>Python 3 standard library</code> &nbsp;.&nbsp; <a href="https://indicaindependent.github.io/vcc-base44-badges/"><code>Make yours in the browser</code></a>
</p>

Show your Base44 badges on your GitHub profile. Paste your profile link, get a card that follows the reader's dark
or light theme. A VCC release, forked from [base44-github-badges](https://github.com/indicaindependent/base44-github-badges) 1.0.

<div align="center">
<picture><source media="(prefers-color-scheme: dark)" srcset="examples/vcc-dark.svg"><source media="(prefers-color-scheme: light)" srcset="examples/vcc-light.svg"><img src="examples/vcc-dark.svg" alt="Example card in the VCC style: the Base44 badges of @indica, with tier and the VCC-003 mark" width="720"></picture>
</div>

## Make yours in the browser

**[indicaindependent.github.io/vcc-base44-badges](https://indicaindependent.github.io/vcc-base44-badges/)**: paste your
link, pick a style, download the SVG files and the snippet. It runs in your browser: no login, no server, nothing stored.

## Or from the command line

You need Python 3. Nothing to install.

```sh
curl -O https://raw.githubusercontent.com/indicaindependent/vcc-base44-badges/main/b44badges.py
python3 b44badges.py https://app.base44.com/@yourname
```

It asks two questions (theme, and badges per row), then writes:

- `base44-badges-dark.svg` and `base44-badges-light.svg` (or one `base44-badges.svg` if you pick a single theme)
- `README-snippet.md`, the markup to paste into your profile README

### Options

| Option | What it does |
|---|---|
| `--style vcc\|classic` | `vcc` (default) uses the VCC palette. `classic` keeps the original colours. |
| `--theme dark\|light\|both` | Card colours. `both` follows the reader's GitHub theme. |
| `--columns 2\|3\|4` | Badges per row. |
| `--milestones` | Adds a row with your profile milestones (Year One, streaks and so on). |
| `--name "Your Name"` | The name on the card, if you want something other than your Base44 display name. |
| `--no-dates` | Hides the "Earned" month under each badge. |
| `--out DIR` | Where to write the files. |
| `--from-json FILE` | Reads a saved profile instead of the network (used by the tests). |
| `--version` | Prints the version. |

Pass the options and it asks nothing.

## Put it on your profile

1. Copy the SVG files into your profile repository (the one named after your username), next to `README.md`.
2. Paste the snippet where you want the card, and commit.
3. When you earn a new badge, make the card again and replace the files.

## Two styles

<div align="center">
<img src="examples/classic-dark.svg" alt="The same card in the classic style, with the original orange accent" width="420">
</div>

The classic style is the original 1.0 look. Both draw every badge with a line icon instead of an emoji, and a badge the
tool doesn't know yet gets a neutral hexagon, so new Base44 badges still show up.

## How it works

It reads the same public data your Base44 profile page shows (`app.base44.com/@yourname`): display name, tier, badges
with their descriptions and dates, and milestones. One request per card. No login, no token, nothing sent anywhere else.
The web page and the command line share one design, and a test checks that they draw exactly the same card.

## Verify

Every release has `SHA256SUMS.txt` and an NFO in [`release/`](release/) and on the release page. Check the file you
downloaded:

```sh
sha256sum b44badges.py          # Linux
shasum -a 256 b44badges.py      # macOS
certutil -hashfile b44badges.py SHA256   # Windows
```

What's tested and what isn't: [CLAIMS.md](CLAIMS.md). Changes: [CHANGELOG.md](CHANGELOG.md).

## Notes

- **Not affiliated with or endorsed by Base44.** Badge names and descriptions come from your own profile.
- The profile data address is the one Base44's own profile page uses. It isn't a documented public API, so it could
  change. If the tool stops working, open an issue.
- Security problems: report them privately, see [SECURITY.md](SECURITY.md).

## Part of VCC

VCC-003 on the [VCC Release Board](https://github.com/indicaindependent/vcc/blob/main/BOARD.md), released to the
[VCC Standard](https://github.com/indicaindependent/vcc/blob/main/STANDARD.md).

## License

MIT. See [LICENSE](LICENSE). The 1.0 code is by the same author, under the same licence.
