"""Join src/head.html + src/body.html + src/app.js into public/index.html."""
from pathlib import Path

root = Path(__file__).resolve().parent.parent
src = root / "src"
html = (
    (src / "head.html").read_text(encoding="utf-8")
    + (src / "body.html").read_text(encoding="utf-8")
    + (src / "app.js").read_text(encoding="utf-8")
    + "\n</script>\n</body>\n</html>\n"
)
(root / "public" / "index.html").write_text(html, encoding="utf-8")
print("wrote", root / "public" / "index.html")
