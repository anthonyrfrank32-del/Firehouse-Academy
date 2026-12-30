cd /home/claude/fire-lab/src && { cat 1.html 2.js 2b.js 2c.js 2f.js 2e.js 2g.js 2d0.js 2h_kits.js 2h.js 2d.js 3.js 3w.js 3b.js 3c.js 3cw.js 3d.js 3e.js 4.js 5.js; cat 5b.js 5c.js 5d.js 5e.js 5m.js 5cv.js 5f.js 5g.js 5h.js 5i.js 5k.js 5l.js 5n.js 5p.js 5q.js 5r.js 5s.js 5t.js 5u.js 5w.js 5v.js 5x.js 5y.js 5zb.js 5zc.js 5zd.js 5ze.js 5zwd.js 5zf.js 5zwa.js 5zkb.js 5zrv.js 5zat.js 5zfw.js 5zh.js 5zwh.js 5zpk.js 5zm.js 5zg.js 5zq.js 5zs.js 5zx.js 5zu.js 5zy.js 5zsn.js 5zst.js 5zvf.js 5zla.js 5zlv.js 5zlw.js 5zlp.js 5zpv.js 5zls.js 5zfe.js 5zpl.js 5zrf.js 5zrx.js 5zin.js 5zkf.js 5zdg.js 5zfo.js 5zca.js 5zcb.js 5zcp.js 5zcc.js 5zbk.js 5zcu.js 5zwt.js 5zn.js; cat 6.js; printf '};__fgRun();\n</script>\n</body>\n</html>\n'; } > ../index.html && python3 - <<'P'
import re,base64
p='/home/claude/fire-lab/'; s=open(p+'index.html').read()
s=s.replace('%%loader%%',open(p+'src/0.js').read().strip())
s=re.sub(r'%%snd:(\w+)%%',lambda m:base64.b64encode(open(p+'snd/'+m[1]+'.mp3','rb').read()).decode(),s); s=re.sub(r'%%img:(\w+)%%',lambda m:'data:image/jpeg;base64,'+base64.b64encode(open(p+'img/'+m[1]+'.jpg','rb').read()).decode(),s); open(p+'index.html','w').write(s)
P
python3 -c "import re;s=open('/home/claude/fire-lab/index.html').read();open('/tmp/chk.js','w').write(s[s.rindex('\n<script>\n')+10:s.rindex('</script>')])" && node --check /tmp/chk.js && wc -c ../index.html
