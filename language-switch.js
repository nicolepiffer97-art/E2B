// Keep the current section when moving between the two static language editions.
(() => {
  const switches = [...document.querySelectorAll('a[data-language]')];
  const updateLinks = () => switches.forEach(link => {
    const target = new URL(link.href);
    target.hash = location.hash;
    link.href = target.href;
  });
  updateLinks();
  window.addEventListener('hashchange', updateLinks);
})();
