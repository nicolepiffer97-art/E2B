"""Regenerate the static English edition after editing Italian copy or locales/en.json.

Run with Python 3 from any directory. No dependencies or network access required.
"""
from html import escape, unescape
from html.parser import HTMLParser
import json
from pathlib import Path
import posixpath
import re
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]
COPY = json.loads((ROOT / 'locales/en.json').read_text(encoding='utf-8'))
PAGES = ['index.html', 'privacy/index.html', 'cookies/index.html']


class EnglishPage(HTMLParser):
    def __init__(self, source):
        super().__init__(convert_charrefs=True)
        self.source = source
        self.directory = posixpath.dirname('en/' + source)
        self.output = []
        self.verbatim = None
        self.missing = set()

    def translate(self, value):
        if value not in COPY:
            self.missing.add(value)
            return value
        return COPY[value]

    def language_url(self, language):
        directory = posixpath.dirname(self.source) or '.'
        if language == 'en':
            directory = 'en/' + directory
        relative = posixpath.relpath(directory, self.directory)
        return './' if relative == '.' else relative + '/'

    def tag(self, tag, attrs):
        raw = self.get_starttag_text()
        attributes = dict(attrs)

        def set_attribute(name, value):
            nonlocal raw
            pattern = r'(\s' + re.escape(name) + r'\s*=\s*)([\"\x27])(.*?)\2'
            if re.search(pattern, raw, flags=re.I | re.S):
                raw = re.sub(pattern, lambda m: m[1] + '"' + escape(value, quote=True) + '"', raw, flags=re.I | re.S)
            else:
                raw = raw[:-1] + ' ' + name + '="' + escape(value, quote=True) + '">'

        for name, value in attrs:
            if value and name in ['alt', 'title', 'aria-label', 'placeholder']:
                set_attribute(name, self.translate(value))
            if tag == 'meta' and name == 'content' and attributes.get('name') == 'description':
                set_attribute(name, self.translate(value))
            if name in ['src', 'href'] and value:
                url = urlsplit(value)
                if not url.scheme and not url.netloc and Path(url.path).suffix in ['.css', '.js', '.svg', '.jpg', '.webp', '.png', '.woff2']:
                    set_attribute(name, '../' + value)

        if tag == 'html':
            set_attribute('lang', 'en')
        language = attributes.get('data-language')
        if language:
            set_attribute('href', self.language_url(language))
            if language == 'en':
                set_attribute('aria-current', 'page')
            else:
                raw = re.sub(r'\saria-current="[^"]*"', '', raw)
        if tag == 'link' and attributes.get('rel') == 'alternate':
            set_attribute('href', self.language_url(attributes['hreflang']))
        if tag == 'a' and attributes.get('href') == 'https://www.eng2k.com/':
            set_attribute('href', 'https://www.eng2k.com/en/')
        self.output.append(raw)
        if tag in ['style', 'script']:
            self.verbatim = tag

    def handle_starttag(self, tag, attrs):
        self.tag(tag, attrs)

    def handle_startendtag(self, tag, attrs):
        self.tag(tag, attrs)

    def handle_endtag(self, tag):
        self.output.append('</' + tag + '>')
        if tag == self.verbatim:
            self.verbatim = None

    def handle_decl(self, value):
        self.output.append('<!' + value + '>')

    def handle_comment(self, value):
        self.output.append('<!--' + value + '-->')

    def handle_data(self, value):
        if self.verbatim or not value.strip():
            self.output.append(value)
            return
        leading = value[:len(value) - len(value.lstrip())]
        trailing = value[len(value.rstrip()):]
        self.output.append(leading + escape(self.translate(value.strip()), quote=False) + trailing)


generated = []
for source in PAGES:
    html = (ROOT / source).read_text(encoding='utf-8')
    # Labels are translated; submitted values stay compatible with the shared form code.
    html = re.sub(r'<option>(.*?)</option>', lambda m: '<option value="' + escape(unescape(m[1]), quote=True) + '">' + m[1] + '</option>', html)
    parser = EnglishPage(source)
    parser.feed(html)
    parser.close()
    if parser.missing:
        raise SystemExit('Add English copy to locales/en.json for: ' + json.dumps(sorted(parser.missing), ensure_ascii=True))
    translated = ''.join(parser.output)
    if source == 'index.html':
        translated = translated.replace('<script src="../app.js', '<script src="../locales/en.js?v=1" defer></script><script src="../app.js', 1)
    generated.append((ROOT / 'en' / source, translated))

# Write only after every page has complete translations.
for file, html in generated:
    file.parent.mkdir(parents=True, exist_ok=True)
    file.write_text(html, encoding='utf-8')
    print(file.relative_to(ROOT).as_posix())
