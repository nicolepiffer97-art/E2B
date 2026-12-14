// Position the translated page before painting it, without a native fragment jump.
(() => {
  const root = document.documentElement;
  const positionParam = 'e2b-reading';
  // The static editions share their structure. Positions within each block account for wrapping differences.
  const blocks = () => [...document.querySelectorAll(
    'main, main > section, main h1, main h2, main h3, main figure, main .world-card, main .technology-panel, main .request-field, footer'
  )].filter(element => !element.closest('[aria-hidden="true"]'));
  const readingLine = () => (document.querySelector('.header')?.getBoundingClientRect().bottom ?? 0) + 20;

  const incoming = new URL(location.href);
  let arrival;
  if (incoming.searchParams.has(positionParam)) {
    try {
      const position = JSON.parse(incoming.searchParams.get(positionParam));
      if (Number.isInteger(position.index) && Number.isFinite(position.fraction) &&
          Number.isFinite(position.pageFraction) &&
          (position.footerTop === null || Number.isFinite(position.footerTop))) {
        arrival = position;
        root.classList.add('restoring-language');
        // Clean the URL early, without a fragment that could trigger a native scroll.
        incoming.searchParams.delete(positionParam);
        incoming.hash = '';
        history.replaceState(history.state, '', incoming.href);
      }
    } catch {
      // Ignore incomplete or malformed position links.
    }
  }

  function footerPosition() {
    const footer = document.getElementById('footer');
    if (!footer) return null;
    const rect = footer.getBoundingClientRect();
    const visible = Math.min(innerHeight, rect.bottom) - Math.max(readingLine(), rect.top);
    return rect.height > 0 && visible >= Math.min(rect.height / 2, 120) ? rect.top : null;
  }

  function capturePosition() {
    const line = readingLine();
    const pageBottom = document.scrollingElement.scrollHeight - innerHeight;
    const edge = scrollY <= 1 ? 'top' : scrollY >= pageBottom - 1 ? 'bottom' : null;
    // A transformed card can extend into the next section. Use section boundaries first.
    const section = [...document.querySelectorAll('main > section, footer')]
      .findLast(element => element.getBoundingClientRect().top <= line);
    let index = -1;
    let fraction = 0;
    let height = Infinity;
    blocks().forEach((element, candidate) => {
      if (section && !section.contains(element)) return;
      const rect = element.getBoundingClientRect();
      if (rect.top <= line && rect.bottom > line && rect.height < height) {
        index = candidate;
        fraction = (line - rect.top) / rect.height;
        height = rect.height;
      }
    });
    const footerTop = footerPosition();
    return {
      index, fraction, edge, footerTop,
      footerExpanded: footerTop !== null && Boolean(document.querySelector('.footer-documents[open]')),
      pageFraction: pageBottom > 0 ? scrollY / pageBottom : 0
    };
  }

  document.addEventListener('DOMContentLoaded', async () => {
    const switches = [...document.querySelectorAll('a[data-language]')];
    const updateLinks = () => {
      const hash = footerPosition() === null ? location.hash : '#footer';
      for (const link of switches) {
        const target = new URL(link.href);
        target.hash = hash;
        if (link.href !== target.href) link.href = target.href;
      }
    };
    window.addEventListener('hashchange', updateLinks);
    let updateFrame;
    window.addEventListener('scroll', () => {
      if (updateFrame) return;
      updateFrame = requestAnimationFrame(() => {updateFrame = null; updateLinks();});
    }, {passive: true});

    for (const link of switches) {
      let pointerPosition;
      link.addEventListener('pointerdown', event => {
        // Capture before the browser can move the sticky header's focused link into view.
        if (event.isPrimary && event.button === 0) pointerPosition = capturePosition();
      });
      link.addEventListener('pointercancel', () => {pointerPosition = undefined;});
      link.addEventListener('click', event => {
        const position = (event.detail ? pointerPosition : undefined) ?? capturePosition();
        pointerPosition = undefined;
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        if (link.dataset.language === root.lang) {
          return;
        }

        const target = new URL(link.href);
        target.searchParams.set(positionParam, JSON.stringify(position));
        target.hash = '';
        location.assign(target.href);
      });
    }

    if (arrival) {
      try {
        await Promise.race([document.fonts?.ready, new Promise(resolve => setTimeout(resolve, 300))]);
        const footer = document.getElementById('footer');
        const footerDocuments = footer?.querySelector('.footer-documents');
        if (arrival.footerExpanded && footerDocuments) footerDocuments.open = true;
        const block = blocks()[arrival.index];
        const rect = block?.getBoundingClientRect();
        const pageBottom = document.scrollingElement.scrollHeight - innerHeight;
        let top = pageBottom * arrival.pageFraction;
        if (arrival.edge === 'top') top = 0;
        else if (arrival.edge === 'bottom') top = pageBottom;
        else if (arrival.footerTop !== null && footer) top = scrollY + footer.getBoundingClientRect().top - arrival.footerTop;
        else if (rect?.height) top = scrollY + rect.top + rect.height * arrival.fraction - readingLine();
        window.scrollTo({top, behavior: 'instant'});

        // Elements already in view should appear in place instead of replaying their entrance.
        for (const element of document.querySelectorAll('.reveal.pending')) {
          const bounds = element.getBoundingClientRect();
          if (bounds.bottom > 0 && bounds.top < innerHeight) element.classList.remove('pending');
        }
        // Let the browser settle the restored layout before showing the page.
        await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      } finally {
        root.classList.remove('restoring-language');
      }
    }
    updateLinks();
  });
})();
