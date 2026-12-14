"""Offline tests for VCC Badges. No network: everything reads tests/fixture-profile.json (synthetic data)."""
import json, os, subprocess, sys, tempfile, unittest
import xml.etree.ElementTree as ET

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
sys.path.insert(0, ROOT)
import b44badges as b  # noqa: E402

FIX = os.path.join(HERE, "fixture-profile.json")
with open(FIX, encoding="utf-8") as fh:
    P = json.load(fh)


def read(path):
    with open(path, encoding="utf-8") as fh:
        return fh.read()


class CardTests(unittest.TestCase):
    def test_every_theme_is_valid_svg(self):
        for theme in b.THEMES:
            for cols in (2, 3, 4):
                root = ET.fromstring(b.card(P, theme, cols, True, milestones=True))
                self.assertTrue(root.tag.endswith("svg"), theme)

    def test_vcc_mark_only_on_vcc_style(self):
        self.assertIn("VCC-003", b.card(P, "vcc-dark"))
        self.assertIn("VCC-003", b.card(P, "vcc-light"))
        self.assertNotIn("VCC-003", b.card(P, "dark"))
        self.assertNotIn("VCC-003", b.card(P, "light"))

    def test_vcc_palette_used(self):
        svg = b.card(P, "vcc-dark")
        self.assertIn('fill="#0B1015"', svg)
        self.assertIn("#4ADE80", svg)

    def test_text_is_escaped(self):
        p = dict(P, display_name="<script>&")
        svg = b.card(p, "vcc-dark")
        self.assertNotIn("<script>", svg)
        self.assertIn("&lt;script&gt;&amp;", svg)

    def test_no_badges_still_draws(self):
        svg = b.card(dict(P, badges=[]), "vcc-dark")
        self.assertIn("No badges yet", svg)
        ET.fromstring(svg)

    def test_dates_can_be_hidden(self):
        self.assertIn("Earned", b.card(P, "vcc-dark", show_dates=True))
        self.assertNotIn("Earned", b.card(P, "vcc-dark", show_dates=False))

    def test_slug_parsing(self):
        self.assertEqual(b.slug_from("https://app.base44.com/@maker.one"), "maker.one")
        self.assertEqual(b.slug_from("maker_one"), "maker_one")


class CliTests(unittest.TestCase):
    def run_cli(self, *args):
        out = tempfile.mkdtemp()
        r = subprocess.run([sys.executable, os.path.join(ROOT, "b44badges.py"), "https://app.base44.com/@demo",
                            "--from-json", FIX, "--out", out, *args], capture_output=True, text=True)
        self.assertEqual(r.returncode, 0, r.stderr)
        return out

    def test_both_themes_and_snippet(self):
        out = self.run_cli("--theme", "both", "--columns", "3")
        self.assertEqual(sorted(os.listdir(out)), ["README-snippet.md", "base44-badges-dark.svg", "base44-badges-light.svg"])
        self.assertIn("prefers-color-scheme: dark", read(os.path.join(out, "README-snippet.md")))

    def test_classic_style(self):
        out = self.run_cli("--theme", "dark", "--columns", "2", "--style", "classic")
        self.assertNotIn("VCC-003", read(os.path.join(out, "base44-badges.svg")))

    def test_version(self):
        r = subprocess.run([sys.executable, os.path.join(ROOT, "b44badges.py"), "--version"], capture_output=True, text=True)
        self.assertIn(b.VERSION, r.stdout + r.stderr)


if __name__ == "__main__":
    unittest.main()
