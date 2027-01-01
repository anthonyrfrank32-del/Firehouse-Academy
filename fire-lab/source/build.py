#!/usr/bin/env python3
"""Puts Project Fireground together: every file in src, the pictures and the sounds become one index.html.

Run it from any computer with Python 3:   python build.py
In the repo it writes ../public/index.html, which is the file the website serves.
"""
import base64, re, shutil, subprocess, sys, tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
OUT = (HERE.parent / "public" if (HERE.parent / "public").is_dir() else HERE) / "index.html"

# The order matters: a file can only use what comes before it while the game is starting up.
# A new file goes in this list, usually near the end but before 6.js.
ORDER = """
1.html 2.js 2b.js 2c.js 2f.js 2e.js 2g.js 2gi.js 2d0.js 2h_kits.js 2h.js 2d.js 3.js 3w.js 3b.js 3c.js
3cw.js 3d.js 3e.js 4.js 5.js 5b.js 5c.js 5d.js 5e.js 5m.js 5mt.js 5m2.js 5cv.js 5f.js 5g.js 5h.js 5i.js 5k.js
5l.js 5n.js 5p.js 5q.js 5r.js 5s.js 5t.js 5u.js 5zfa.js 5w.js 5v.js 5x.js 5y.js 5zb.js 5zc.js 5zd.js 5ze.js 5zip.js
5zwd.js 5zfs.js 5zf.js 5zws.js 5zwa.js 5zkb.js 5zrv.js 5zat.js 5zfw.js 5zh.js 5zwh.js 5zpk.js 5zm.js 5zg.js 5zq.js 5zbp.js
5zs.js 5zx.js 5zu.js 5zy.js 5zsn.js 5zst.js 5zvf.js 5zla.js 5zlv.js 5zlw.js 5zlp.js 5zpv.js 5zls.js 5zwc.js 5zsu.js 5zsv.js
5zfe.js 5zxb.js 5zxj.js 5zpr.js 5zwf.js 5ztc.js 5zpl.js 5zrf.js 5zrx.js 5zin.js 5zkf.js 5zsb.js 5zsr.js 5zdg.js 5zfo.js 5zca.js 5zcb.js 5zcp.js 5zcc.js
5zbk.js 5zcu.js 5zwt.js 5zmm.js 5zmc.js 5zn.js 5zsw.js 5zdb.js 5zdp.js 5zrl.js 5zhy.js 5zxq.js 5zct.js 5ztk.js 5zcm.js 6.js
""".split()

missing = [f for f in ORDER if not (HERE / "src" / f).is_file()]
if missing:
    sys.exit("Missing from src: " + ", ".join(missing))
extra = sorted(p.name for p in (HERE / "src").iterdir() if p.suffix in (".js", ".html") and p.name not in ORDER and p.name != "0.js")
if extra:
    print("Not in the ORDER list, so not in the game: " + ", ".join(extra))

read = lambda p: p.read_text(encoding="utf-8")
b64 = lambda p: base64.b64encode(p.read_bytes()).decode()
page = "".join(read(HERE / "src" / f) for f in ORDER) + "};__fgRun();\n</script>\n</body>\n</html>\n"
page = page.replace("%%loader%%", read(HERE / "src" / "0.js").strip())
page = re.sub(r"%%snd:(\w+)%%", lambda m: b64(HERE / "snd" / (m[1] + ".mp3")), page)
page = re.sub(r"%%img:(\w+)%%", lambda m: "data:image/jpeg;base64," + b64(HERE / "img" / (m[1] + ".jpg")), page)
page = re.sub(r"%%webp:(\w+)%%", lambda m: "data:image/webp;base64," + b64(HERE / "img" / (m[1] + ".webp")), page)

# With Node installed, catch typing mistakes before the file is written.
node = shutil.which("node")
if node:
    code = page[page.rindex("\n<script>\n") + 10 : page.rindex("</script>")]
    with tempfile.TemporaryDirectory() as d:
        t = Path(d) / "game.js"
        t.write_text(code, encoding="utf-8", newline="\n")
        r = subprocess.run([node, "--check", str(t)], capture_output=True, text=True)
    if r.returncode:
        sys.exit("There is a mistake in the code, so nothing was written:\n" + r.stderr[:1500])
OUT.write_text(page, encoding="utf-8", newline="\n")
print(f"Built {OUT} ({OUT.stat().st_size / 1e6:.1f} MB)." + ("" if node else " Node is not installed, so the code was not checked for mistakes."))
