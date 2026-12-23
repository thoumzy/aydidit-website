#!/usr/bin/env python3
"""Makes the invitation pages from /404.html: invitation/<circle|goal|habit>/<language>/index.html.

GitHub Pages answers 404 to /invitation/<code>, and message apps show no preview for such a page: these are real pages,
with the title and picture of what is being proposed, in the sender's language (the page itself follows the visitor's).
Run it again after changing 404.html:  python3 invitation/build.py
"""
import pathlib, re

ROOT = pathlib.Path(__file__).resolve().parent.parent
TITLES = {
    'habit': {'fr': 'Une habitude à faire à deux', 'en': 'A habit to do together', 'es': 'Un hábito para hacer a dos', 'pt': 'Um hábito para fazer a dois', 'de': 'Eine Gewohnheit für euch beide', 'it': 'Un’abitudine da fare in due'},
    'goal': {'fr': 'Un objectif à faire à deux', 'en': 'A goal to do together', 'es': 'Un objetivo para hacer a dos', 'pt': 'Um objetivo para fazer a dois', 'de': 'Ein Ziel zu zweit', 'it': 'Un obiettivo da fare in due'},
    'circle': {'fr': 'Une invitation pour toi', 'en': 'An invitation for you', 'es': 'Una invitación para ti', 'pt': 'Um convite para você', 'de': 'Eine Einladung für dich', 'it': 'Un invito per te'},
}
SIZE = {'habit': (1128, 1008), 'goal': (1128, 1200)}
page = (ROOT / '404.html').read_text()


def once(pattern, new, text):
    out, n = re.subn(pattern, lambda _: new, text)
    assert n == 1, pattern
    return out


for kind, titles in TITLES.items():
    for lang, title in titles.items():
        s = once(r'<html lang="en">', f'<html lang="{lang}">', page)
        s = once(r'<title>AYDIDIT</title>', f'<title>{title}</title>', s)
        s = once(r'  <meta name="description"[^>]*>\n', f'  <meta name="description" content="AYDIDIT">\n', s)
        s = once(r'  <meta property="og:title"[^>]*>', f'  <meta property="og:title" content="{title}">\n  <meta property="og:type" content="website">\n  <meta property="og:site_name" content="AYDIDIT">', s)
        s = once(r'  <meta property="og:description"[^>]*>', '  <meta property="og:description" content="aydidit.app">', s)
        if kind in SIZE:
            w, h = SIZE[kind]
            s = once(r'  <meta property="og:image"[^>]*>', f'  <meta property="og:image" content="https://aydidit.app/invitation/preview/{kind}-{lang}.jpg">\n  <meta property="og:image:width" content="{w}">\n  <meta property="og:image:height" content="{h}">\n  <meta name="twitter:card" content="summary_large_image">', s)
        s, n = re.subn(r'  <!-- GitHub Pages serves.*?-->\n', "  <!-- Made by /invitation/build.py from /404.html: don't edit here. -->\n", s, flags=re.S)
        assert n == 1
        out = ROOT / 'invitation' / kind / lang
        out.mkdir(parents=True, exist_ok=True)
        (out / 'index.html').write_text(s)
