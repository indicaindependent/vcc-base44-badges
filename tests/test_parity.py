"""The web generator (docs/vcc-badges.js) must draw the same card as the CLI. Skipped if Node.js isn't installed."""
import json, os, re, shutil, subprocess, sys, unittest

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))
import b44badges as b  # noqa: E402

FIX = os.path.join(HERE, "fixture-profile.json")
norm = lambda s: re.sub(r"(\d+)\.0(?!\d)", r"\1", s)  # 65.0 (Python) and 65 (JavaScript) are the same number


@unittest.skipUnless(shutil.which("node"), "Node.js not installed")
class ParityTests(unittest.TestCase):
    def test_web_matches_cli(self):
        with open(FIX, encoding="utf-8") as fh:
            p = json.load(fh)
        for theme in b.THEMES:
            for cols in (2, 3, 4):
                for dates, ms in ((True, True), (False, False)):
                    js = subprocess.run(["node", os.path.join(HERE, "parity.js"), FIX, theme, str(cols), "1" if dates else "0", "1" if ms else "0"],
                                        capture_output=True, text=True, encoding="utf-8", check=True).stdout
                    py = b.card(p, theme, cols, dates, milestones=ms)
                    self.assertEqual(norm(js), norm(py), f"{theme} cols={cols} dates={dates} milestones={ms}")


if __name__ == "__main__":
    unittest.main()
