"""Add another language (fr, es, de, ...) next to the English data-lang spans.

First used for French on 2026-12-09. Run from the repo root.

  extract: python scripts/i18n/add_lang_spans.py extract LANG out.json FILE...
    Writes a JSON list of {id, file, en} for every static (non-Liquid) English
    block, deduplicated by text. Add a LANG key to each entry you translate,
    e.g. {"en": "Contact Us", "fr": "Nous contacter"}.

  apply:   python scripts/i18n/add_lang_spans.py apply LANG strings.json FILE...
    After each data-lang="en" element, insert a data-lang="LANG" sibling:
      - the English text has a translation  -> translated copy
      - the English is Liquid {{ x_en }}    -> {{ x_LANG | default: x_en }}
      - anything else                       -> nothing; CSS shows the English
    Re-running is safe: elements that already have a LANG sibling are skipped.

A new LANG also needs its CSS rules (copy the [lang="fr"] rules in
assets/css/style.scss), an <option> in _includes/nav.html, an entry in LANGS in
assets/js/lang.js, and LANG_fr-style fields in the YAML it should translate.
Elements whose English contains Liquid logic ({% if %}, filters) are reported
as skipped and need a hand-written sibling.
"""
import io
import json
import re
import sys

OPEN_RE = re.compile(r'<([a-zA-Z][a-zA-Z0-9]*)\b([^>]*?)\bdata-lang="en"([^>]*)>')
LIQ_RE = re.compile(r'\{\{\s*([\w.\[\]"\']+?)_en\s*\}\}')


def find_blocks(text):
    """Yield (start, end, tag, open_tag, inner) for each data-lang="en" element."""
    pos = 0
    while True:
        m = OPEN_RE.search(text, pos)
        if not m:
            return
        tag = m.group(1).lower()
        tag_re = re.compile(r'<(/?)%s\b[^>]*>' % tag, re.I)
        depth, i = 1, m.end()
        while depth:
            t = tag_re.search(text, i)
            if not t:
                raise SystemExit('unclosed <%s> at offset %d' % (tag, m.start()))
            depth += -1 if t.group(1) else 1
            i = t.end()
        yield m.start(), i, tag, m.group(0), text[m.end():t.start()]
        pos = i


def has_liquid(s):
    return '{{' in s or '{%' in s


def extract(lang, out_path, files):
    seen, out = set(), []
    for f in files:
        text = io.open(f, encoding='utf-8').read()
        for _s, _e, _tag, _ot, inner in find_blocks(text):
            key = inner.strip()
            if not key or has_liquid(key) or key in seen:
                continue
            seen.add(key)
            out.append({'id': len(out), 'file': f, 'en': key})
    json.dump(out, io.open(out_path, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print(len(out), 'strings,', sum(len(x['en']) for x in out), 'characters')


def apply(lang, data_path, files):
    table = {x['en']: x[lang] for x in json.load(io.open(data_path, encoding='utf-8')) if x.get(lang)}
    marker = 'data-lang="%s"' % lang
    counts = {'translated': 0, 'liquid': 0, 'skipped': 0}
    for f in files:
        text = io.open(f, encoding='utf-8', newline='').read()
        parts, last = [], 0
        for _s, e, tag, ot, inner in find_blocks(text):
            after = text[e:e + 200].lstrip()
            if after.startswith('<' + tag) and marker in after.split('>', 1)[0]:
                continue
            key = inner.strip()
            if key in table:
                new_inner = inner.replace(key, table[key])
                counts['translated'] += 1
            elif has_liquid(key) and LIQ_RE.search(inner):
                new_inner = LIQ_RE.sub(
                    lambda mm: '{{ %s_%s | default: %s_en }}' % (mm.group(1), lang, mm.group(1)), inner)
                counts['liquid'] += 1
            else:
                counts['skipped'] += 1
                continue
            parts.append(text[last:e])
            parts.append(ot.replace('data-lang="en"', marker) + new_inner + '</%s>' % tag)
            last = e
        parts.append(text[last:])
        new = ''.join(parts)
        if new != text:
            io.open(f, 'w', encoding='utf-8', newline='').write(new)
    print(counts)


if __name__ == '__main__':
    if len(sys.argv) < 5 or sys.argv[1] not in ('extract', 'apply'):
        raise SystemExit(__doc__)
    mode, lang, data, files = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4:]
    (extract if mode == 'extract' else apply)(lang, data, files)
