"""Ghép src/ thành index.html: python3 build.py"""
from pathlib import Path
s = Path("src")
html = (s / "shell.html").read_text(encoding="utf-8")
data = (s / "data.js").read_text(encoding="utf-8") + "\n" + (s / "data2.js").read_text(encoding="utf-8") + "\n" + (s / "data3.js").read_text(encoding="utf-8")
html = html.replace("/*DATA*/", data).replace("/*APP*/", (s / "app.js").read_text(encoding="utf-8"))
Path("index.html").write_text(html, encoding="utf-8")
print("Đã tạo index.html")
