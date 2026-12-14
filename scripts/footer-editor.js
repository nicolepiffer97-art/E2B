// Loaded by the local preview only when the editor is requested.
(() => {
  const endpoint = '/__e2b_footer_layout';
  const root = document.documentElement;
  const columns = [['brand', 'Marchio'], ['contact', 'Recapiti E2B'], ['resources', 'Il gruppo']];
  const positions = [['stretch', 'Tutta la colonna'], ['start', 'Sinistra'], ['center', 'Centro'], ['end', 'Destra']];
  const alignments = [['left', 'Sinistra'], ['center', 'Centro'], ['right', 'Destra']];
  const options = choices => choices.map(([value, label]) => `<option value="${value}">${label}</option>`).join('');

  // Keep the editor available when switching between EN and IT.
  for (const link of document.querySelectorAll('a[data-language]')) {
    const url = new URL(link.href);
    url.searchParams.set('layout', '1');
    link.href = url.href;
  }

  const host = document.createElement('div');
  const ui = host.attachShadow({mode:'open'});
  ui.innerHTML = `
    <style>
      :host{position:fixed;inset:auto 16px 16px auto;z-index:90;max-width:calc(100vw - 32px);max-width:calc(100dvw - 32px);font:14px/1.35 system-ui;color:#15364d}
      *{box-sizing:border-box}
      button,select,input{font:inherit}
      button{cursor:pointer}
      button:focus-visible,select:focus-visible,input:focus-visible{outline:2px solid #004a87;outline-offset:3px}
      [hidden]{display:none!important}
      .launcher,.save{background:#004a87;color:white;border:1px solid #004a87;border-radius:4px;padding:8px 12px}
      .launcher{display:block;margin-left:auto;margin-top:8px}
      .panel{width:326px;max-width:100%;max-height:min(67vh,575px);max-height:min(67dvh,575px);overflow:auto;overscroll-behavior:contain;background:#fff;border:1px solid #afc0cc;border-radius:6px;box-shadow:0 6px 24px #15364d26;padding:14px}
      h2{margin:0;font-size:16px}
      header, .actions{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
      .quiet{background:none;color:#004a87;border:0;text-decoration:underline;text-underline-offset:2px;padding:4px}
      fieldset{margin:12px 0;padding:6px 8px 8px;border:1px solid #ced8df;min-width:0}
      fieldset label{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:6px}
      legend{font-weight:600}
      select{min-width:106px;max-width:100%;padding:3px;color:inherit;background:#fff;border:1px solid #9db1bf;border-radius:3px}
      .slider{display:grid;grid-template-columns:1fr auto;column-gap:8px;align-items:center}
      .slider input{grid-column:1 / -1;width:100%;margin:2px 0;accent-color:#004a87}
      .save-bar{position:sticky;bottom:-14px;background:white;padding:8px 0;border-top:1px solid #ced8df}
      .status{font-size:12px;min-height:1.35em;margin:8px 0 0}
      button:disabled{opacity:.55;cursor:default}
    </style>
    <aside class="panel" id="editor-panel" aria-labelledby="footer-editor-title" hidden>
      <header><h2 id="footer-editor-title">Modifica footer</h2><button class="quiet show-footer" type="button">Vai al footer</button></header>
      <fieldset>
        <legend>Colonne su desktop</legend>
        ${columns.map(([key, title]) => `<label class="slider">${title}<output></output><input type="range" min="0.5" max="4" step="0.1" data-key="${key}-width" data-unit="fr" aria-label="Larghezza ${title}"></label>`).join('')}
        <label class="slider">Spazio tra colonne (% schermo)<output></output><input type="range" min="0" max="9" step="0.5" data-key="gap" data-unit="vw" aria-label="Spazio tra colonne"></label>
      </fieldset>
      ${columns.map(([key, title]) => `<fieldset><legend>${title}</legend><label>Posizione del blocco <select data-key="${key}-position" aria-label="Posizione del blocco ${title}">${options(positions)}</select></label><label>Allineamento del testo <select data-key="${key}-align" aria-label="Allineamento del testo ${title}">${options(alignments)}</select></label></fieldset>`).join('')}
      <div class="save-bar">
        <div class="actions"><button class="save" type="button" disabled>Salva sul branch</button><button class="quiet reset" type="button" disabled>Annulla modifiche</button></div>
        <p class="status" role="status">Caricamento delle impostazioni…</p>
      </div>
    </aside>
    <button class="launcher" type="button" aria-expanded="false" aria-controls="editor-panel">Modifica footer</button>
  `;
  document.body.append(host);

  const panel = ui.querySelector('.panel');
  const launcher = ui.querySelector('.launcher');
  const save = ui.querySelector('.save');
  const reset = ui.querySelector('.reset');
  const status = ui.querySelector('.status');
  const fields = [...ui.querySelectorAll('[data-key]')];
  let saved;

  const showFooter = () => document.querySelector('footer').scrollIntoView({block:'end', behavior:'instant'});
  function setOpen(open, scrollToFooter = true) {
    panel.hidden = !open;
    launcher.textContent = open ? 'Nascondi editor' : 'Modifica footer';
    launcher.setAttribute('aria-expanded', String(open));
    if (open && scrollToFooter) showFooter();
  }
  function settings() {
    return Object.fromEntries(fields.map(field => [field.dataset.key, field.value + (field.dataset.unit || '')]));
  }
  function applyLayout() {
    const layout = settings();
    for (const [key, value] of Object.entries(layout)) root.style.setProperty(`--footer-${key}`, value);
    for (const field of fields) {
      const output = field.parentElement.querySelector('output');
      if (output) output.value = field.value.replace('.', ',') + (field.dataset.unit === 'fr' ? '×' : '%');
    }
    const dirty = Object.keys(layout).some(key => layout[key] !== saved[key]);
    save.disabled = reset.disabled = !dirty;
  }
  function loadFields(values) {
    for (const field of fields) {
      const value = values[field.dataset.key];
      field.value = field.dataset.unit ? String(parseFloat(value)) : value;
    }
    applyLayout();
  }

  launcher.addEventListener('click', () => setOpen(panel.hidden));
  ui.querySelector('.show-footer').addEventListener('click', showFooter);
  ui.addEventListener('input', event => {
    if (!saved || !event.target.matches('[data-key]')) return;
    applyLayout();
    status.textContent = save.disabled ? '' : 'Modifiche da salvare';
  });
  reset.addEventListener('click', () => {
    loadFields(saved);
    status.textContent = 'Ripristinate le impostazioni del branch.';
  });
  save.addEventListener('click', async () => {
    save.disabled = true;
    try {
      const response = await fetch(endpoint, {
        method:'POST', headers:{'Content-Type':'application/json'},
        body:JSON.stringify({values:settings(),previous:saved})
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      saved = data;
      applyLayout();
      status.textContent = save.disabled ? 'Salvato nei file del branch. Vale per EN e IT.' : 'Salvato. Ci sono altre modifiche da salvare.';
    } catch (error) {
      applyLayout();
      status.textContent = error.message || 'Salvataggio non riuscito.';
    }
  });

  fetch(endpoint).then(response => {
    if (!response.ok) throw new Error('Impostazioni non disponibili.');
    return response.json();
  }).then(values => {
    saved = values;
    loadFields(values);
    status.textContent = '';
  }).catch(error => {status.textContent = error.message;});

  setOpen(true, !root.classList.contains('restoring-language'));
})();
