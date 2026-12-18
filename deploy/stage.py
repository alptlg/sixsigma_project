# stage.py
# Builds deploy/connect/, the folder that goes to Posit Connect. Connect ships exactly the files its
# manifest.json lists, and the dashboard needs files from several top-level folders (functions/, data/,
# analysis/, dashboard/), so this copies only those into one self-contained folder with the same layout.
# Text files are written with LF line endings so the manifest's checksums match what Git and the runner hold.
#
# Run from the project folder, after `npm run build` in dashboard/web:
#   .venv/Scripts/python deploy/stage.py
# Then commit deploy/connect/ (never edit it by hand: change the source and run this again).

import json
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "deploy" / "connect"
PY_VERSION = "3.12"
ENTRYPOINT = "dashboard.api.app:app"

# (source folder or file, glob) pairs copied with the same relative path
SOURCES = [
    ("functions", "*.py"),
    ("analysis", "plots.py"),
    ("dashboard", "__init__.py"),
    ("dashboard/api", "*.py"),
    ("dashboard/web/dist", "**/*"),
    ("data", "components.csv"),
    ("data", "prices.csv"),
    ("data/examples", "*.csv"),
    ("data/examples", "*.json"),
    ("data/reference", "published_fit.csv"),
]
TEXT = {".py", ".csv", ".html", ".js", ".css", ".svg", ".json", ".txt", ".map"}

REQUIREMENTS = """fastapi==0.115.0
starlette==0.38.6
pydantic==2.14.4
uvicorn==0.55.0
numpy==2.5.5
pandas==3.1.2
scipy==1.18.1
statsmodels==0.15.0
patsy==1.0.3
matplotlib==3.11.2
mizani==0.14.6
plotnine==0.15.9
openpyxl==3.1.5
reportlab==5.1.3
"""


def copy(src, dst):
    dst.parent.mkdir(parents=True, exist_ok=True)
    if src.suffix.lower() in TEXT:
        dst.write_bytes(src.read_bytes().replace(b"\r\n", b"\n"))
    else:
        shutil.copyfile(src, dst)


def main():
    if not (ROOT / "dashboard" / "web" / "dist" / "index.html").exists():
        sys.exit("No dashboard/web/dist/index.html. Run `npm run build` in dashboard/web first.")
    if OUT.exists():
        shutil.rmtree(OUT)
    n = 0
    for folder, pattern in SOURCES:
        for src in sorted((ROOT / folder).glob(pattern)):
            if src.is_file() and src.name not in {"errors.log", "make_mock.py"} and "__pycache__" not in src.parts:
                copy(src, OUT / src.relative_to(ROOT))
                n += 1
    (OUT / "requirements.txt").write_text(REQUIREMENTS, newline="\n")
    (OUT / ".python-version").write_text(PY_VERSION + "\n", newline="\n")
    (OUT / ".gitattributes").write_text("* -text\n", newline="\n")      # keep every byte as written
    print(f"copied {n} files into {OUT.relative_to(ROOT)}")
    # The manifest is a fingerprint of this machine's Python and the files. Written here, committed, and
    # shipped untouched by the workflow (the workflow never rewrites it).
    subprocess.run([sys.executable, "-m", "rsconnect.main", "write-manifest", "fastapi", str(OUT),
                    "--entrypoint", ENTRYPOINT, "--overwrite"], check=True)
    # rsconnect writes CRLF and this machine's Windows locale; Connect runs on Linux and the workflow rejects
    # CRLF, so rewrite the file with LF and the UTF-8 locale the course's working deploy uses.
    mf = OUT / "manifest.json"
    manifest = json.loads(mf.read_text(encoding="utf-8"))
    manifest["locale"] = ".UTF-8"
    mf.write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8", newline="\n")
    print("wrote", mf.relative_to(ROOT))


if __name__ == "__main__":
    main()
