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
  const english = document.documentElement.lang === 'en';
  const text = (it, en) => english ? en : it;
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
      ? text('Questa è una simulazione: nessun dato è stato inviato e non è partita alcuna email.', 'This is a preview: no data has been sent and no email has been dispatched.')
      : text('Abbiamo ricevuto la tua richiesta. Riceverai una conferma all’indirizzo email che hai indicato.', 'We have received your enquiry. A confirmation will be sent to the email address you provided.');
    byId('request-dialog-copy').textContent = message;
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else status.textContent = text('Richiesta inviata. ', 'Enquiry submitted. ') + message;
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
      status.textContent = text('L’invio online non è ancora attivo. La richiesta non è stata inviata.', 'Online submission is not active yet. Your enquiry has not been sent.');
      return;
    }
    active = true;
    submit.disabled = true;
    label.textContent = text('Invio in corso…', 'Sending…');
    status.textContent = label.textContent;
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
      status.textContent = text('Non siamo riusciti a confermare l’invio. Il testo è ancora nel form.', 'We could not confirm submission. Your text is still in the form.');
    } finally {
      active = false;
      submit.disabled = false;
      label.textContent = text('Invia la richiesta', 'Send enquiry');
    }
  });
})();
