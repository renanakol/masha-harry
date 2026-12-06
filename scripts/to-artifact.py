"""Turns dist-preview/masharry-preview.html into a claude.ai artifact page (no html/head/body tags).
Usage: python3 scripts/to-artifact.py OUTPUT_PATH"""
import re, sys
s = open('dist-preview/masharry-preview.html', encoding='utf8').read()
head = re.search(r'<head>(.*?)</head>', s, re.S).group(1)
body = re.search(r'<body>(.*?)</body>', s, re.S).group(1)
head = re.sub(r'<meta charset[^>]*>|<meta name="viewport"[^>]*>|<title>.*?</title>', '', head)
out = ('<title>Masha Harry Preview</title>\n'
       '<style>html{direction:rtl}body{background:hsl(30 60% 98%)}</style>\n'
       '<script>document.documentElement.lang="he";document.documentElement.dir="rtl";</script>\n'
       + head + '\n' + body)
open(sys.argv[1], 'w', encoding='utf8').write(out)
