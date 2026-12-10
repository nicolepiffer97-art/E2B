(() => {
  'use strict';
  const form = document.getElementById('brief-form');
  const dialog = document.getElementById('request-dialog');
  if (!form || !dialog) return;
  const byId = id => document.getElementById(id);
  const submit = byId('request-submit');
  const label = byId('request-submit-label');
  const status = byId('request-status');
  const message = byId('message');
  const demo = form.hasAttribute('data-request-preview');
  const endpoint = form.dataset.requestEndpoint?.trim();
  let active = false;
  const otherFields = ['audience', 'goal'].map(name => ({
    select: byId(name),
    input: byId(name + '-other')
  }));

  for (const { select, input } of otherFields) {
    const sync = () => {
      const isOther = select.value === 'Altro';
      input.parentElement.hidden = !isOther;
      input.disabled = !isOther;
      input.required = isOther;
    };
    select.addEventListener('change', sync);
    form.addEventListener('reset', () => queueMicrotask(sync));
    window.addEventListener('pageshow', sync);
    sync();
  }

  submit.disabled = false;
  dialog.addEventListener('close', () => submit.focus());

  function showConfirmation(simulated) {
    byId('request-dialog-preview').hidden = !simulated;
    const message = simulated
      ? 'Questa è una simulazione: nessun dato è stato inviato e non è partita alcuna email.'
      : 'Abbiamo ricevuto la tua richiesta. Riceverai una conferma all’indirizzo email che hai indicato.';
    byId('request-dialog-copy').textContent = message;
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else status.textContent = 'Richiesta inviata. ' + message;
  }

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (active) return;
    if (!form.reportValidity()) return;
    status.textContent = '';
    if (demo) {
      showConfirmation(true);
      return;
    }
    if (!endpoint) {
      status.textContent = 'L’invio online non è ancora attivo. La richiesta non è stata inviata.';
      return;
    }
    active = true;
    submit.disabled = true;
    label.textContent = 'Invio in corso…';
    status.textContent = 'Invio in corso…';
    try {
      const url = new URL(endpoint, location.href);
      if (url.protocol !== 'https:') throw new Error('Invalid request endpoint');
      const fields = new FormData(form);
      fields.set('email', String(fields.get('email')).trim());
      for (const { input } of otherFields) {
        if (!input.disabled) fields.set(input.name, input.value.trim());
      }
      const optionalMessage = message.value.trim();
      if (optionalMessage) fields.set('message', optionalMessage);
      else fields.delete('message');
      const response = await fetch(url.href, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        credentials: 'omit',
        redirect: 'error',
        signal: AbortSignal.timeout(15000),
        body: fields
      });
      const result = await response.json();
      if (!response.ok || result?.ok !== true) throw new Error('Unconfirmed submission');
      form.reset();
      status.textContent = '';
      showConfirmation(false);
    } catch {
      status.textContent = 'Non siamo riusciti a confermare l’invio. Il testo è ancora nel form.';
    } finally {
      active = false;
      submit.disabled = false;
      label.textContent = 'Invia la richiesta';
    }
  });
})();
