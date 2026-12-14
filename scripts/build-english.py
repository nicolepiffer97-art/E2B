"""Generate the English default site from it/ and locales/en.json.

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
EN_LINKS = {
    'https://www.eng2k.com/':
        'https://www.eng2k.com/en/',
    'https://www.eng2k.com/wp-content/uploads/2026/11/e2k_group_company_profile_11_2026_it.pdf':
        'https://www.eng2k.com/wp-content/uploads/2026/11/e2k_group_company_profile_11_2026_en.pdf',
    'https://www.eng2k.com/wp-content/uploads/2026/03/eng2k_bilancio-sostenibilita_2024_digital.pdf':
        'https://www.eng2k.com/wp-content/uploads/2025/02/eng2k_sustainability_report_2023.pdf',
    'https://www.eng2k.com/wp-content/uploads/2024/09/Codice-Etico-Gruppo-FBH-19.04.2024.pdf':
        'https://www.als-spa.it/wp-content/uploads/2024/09/als_spa_code_of_ethics.pdf',
}


class EnglishPage(HTMLParser):
    def __init__(self, source, destination):
        super().__init__(convert_charrefs=True)
        self.source = source
        self.directory = posixpath.dirname(destination) or '.'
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
        if language == 'it':
            directory = 'it/' + directory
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
                    resource = posixpath.normpath(posixpath.join('it', posixpath.dirname(self.source), url.path))
                    relative = posixpath.relpath(resource, self.directory)
                    set_attribute(name, relative + ('?' + url.query if url.query else '') + ('#' + url.fragment if url.fragment else ''))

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
        if tag == 'a' and attributes.get('href') in EN_LINKS:
            set_attribute('href', EN_LINKS[attributes['href']])
            if attributes.get('hreflang') == 'it':
                set_attribute('hreflang', 'en')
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
    html = (ROOT / 'it' / source).read_text(encoding='utf-8')
    # Labels are translated; submitted values stay compatible with the shared form code.
    html = re.sub(r'<option>(.*?)</option>', lambda m: '<option value="' + escape(unescape(m[1]), quote=True) + '">' + m[1] + '</option>', html)
    # Keep /en/ working for existing preview links, while EN selects the site root.
    for destination in [source, 'en/' + source]:
        parser = EnglishPage(source, destination)
        parser.feed(html)
        parser.close()
        if parser.missing:
            raise SystemExit('Add English copy to locales/en.json for: ' + json.dumps(sorted(parser.missing), ensure_ascii=True))
        translated = ''.join(parser.output)
        if source == 'index.html':
            locale = posixpath.relpath('locales/en.js', parser.directory)
            translated = re.sub(r'(?=<script src="[^"]*app\.js[^\"]*" defer>)', lambda _: '<script src="' + locale + '?v=1" defer></script>', translated, count=1)
        generated.append((ROOT / destination, translated))

# Write only after every page has complete translations.
for file, html in generated:
    file.parent.mkdir(parents=True, exist_ok=True)
    file.write_text(html, encoding='utf-8')
    print(file.relative_to(ROOT).as_posix())
