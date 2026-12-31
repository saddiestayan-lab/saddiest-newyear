# run after pushing to bump cache version
import re, time
from pathlib import Path

p = Path("SNOWMAN/sw.js")
s = p.read_text(encoding="utf-8", errors="replace")
new_v = int(time.time())
s = re.sub(r"const CACHE = 'saddiest-v\d+';", f"const CACHE = 'saddiest-v{new_v}';", s)
p.write_text(s, encoding="utf-8")
print(f"sw.js cache bumped to v{new_v}")
