#!/usr/bin/env bash
# Puts the pieces in src/ together into one page: ../public/index.html
set -e
cd "$(dirname "$0")/src"
ORDER="2 2b 2c 2f 2e 2d 3 3b 3c 3d 3e 4 5 5b 5c 5d 5e 5m 5f 5g 5h 5i 5k 5l 5n 5p 5q 5r 5s 5t 5u 5w 5v 5x 5y 5zc 6"
{ cat 1.html; for f in $ORDER; do cat $f.js; done; printf '</script>\n</body>\n</html>\n'; } > /tmp/fireground.html
python3 - <<'P'
import re,base64,os
root=os.path.abspath('..')
s=open('/tmp/fireground.html').read()
s=re.sub(r'%%img:(\w+)%%',lambda m:'data:image/jpeg;base64,'+base64.b64encode(open(f'{root}/img/{m[1]}.jpg','rb').read()).decode(),s)
open(f'{root}/../public/index.html','w').write(s)
P
echo "Built public/index.html"
