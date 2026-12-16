import os
import shutil
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / "dist"

sys.path.insert(0, str(ROOT))
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings")

import django

django.setup()

from django.test import Client

response = Client().get("/")
if response.status_code != 200:
    raise SystemExit(f"Portfolio render failed with HTTP {response.status_code}")

DIST.mkdir(parents=True, exist_ok=True)
(DIST / "index.html").write_bytes(response.content)
shutil.copytree(ROOT / "static", DIST / "static", dirs_exist_ok=True)
print(f"Built static portfolio in {DIST}")
