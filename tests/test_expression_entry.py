from html.parser import HTMLParser
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
import unittest


ROOT = Path(__file__).resolve().parents[1]


class NavigationLinks(HTMLParser):
    def __init__(self, page):
        super().__init__()
        self.links = set()
        self.feed(page.read_text(encoding="utf-8"))

    def handle_starttag(self, tag, attrs):
        if tag == "a":
            self.links.add(dict(attrs).get("href"))


class ExpressionEntryTest(unittest.TestCase):
    def test_home_links_to_expression_guide_after_rebuilding(self):
        self.assertIn("expressions/", NavigationLinks(ROOT / "index.html").links)
        with tempfile.TemporaryDirectory() as temp:
            directory = Path(temp)
            shutil.copy(ROOT / "build_app.py", directory)
            (directory / "vocab_data.json").write_text("[]", encoding="utf-8")
            subprocess.run([sys.executable, str(directory / "build_app.py")], check=True)
            self.assertIn("expressions/", NavigationLinks(directory / "index.html").links)

    def test_guide_links_back_to_flashcards(self):
        page = ROOT / "expressions" / "index.html"
        self.assertTrue(page.is_file(), "The linked guide must have a page")
        self.assertIn("../", NavigationLinks(page).links)


if __name__ == "__main__":
    unittest.main()
