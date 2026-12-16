/* Dream Setter — Book a Demo form.
   Sends submissions to GoHighLevel, as set in /site-config.js:
   - ghlFormId: embed the GHL form "DS Book a Demo" in place of this form, or
   - demoFormEndpoint: post this form to a GHL workflow Inbound Webhook. */
(function () {
  'use strict';
  const cfg = Object.assign({ demoFormEndpoint: '', ghlFormId: '', phone: '1-800-360-2182', email: 'support@dreamsetter.net' }, window.DreamSetterConfig || {});
  const $ = (id) => document.getElementById(id);
  const form = $('demo-form'), status = $('df-status'), submit = $('df-submit');
  const fallback = 'Please call us at ' + cfg.phone + ' or email ' + cfg.email + '.';
  const CONSENT_VERSION = '2026-12-v1';
  let consentTickedAt = '';
  $('df-sms').addEventListener('change', (e) => { consentTickedAt = e.target.checked ? new Date().toISOString() : ''; });

  /* Option 1: embed the GHL form */
  const formId = String(cfg.ghlFormId || '').trim().replace(/^.*\/widget\/form\//, '').replace(/[^A-Za-z0-9_-]/g, '');
  if (formId) {
    const slot = $('ghl-form-slot');
    const frame = document.createElement('iframe');
    frame.src = 'https://api.leadconnectorhq.com/widget/form/' + formId;
    frame.id = 'inline-' + formId;
    frame.title = 'DS Book a Demo';
    frame.style.cssText = 'width:100%;height:100%;min-height:900px;border:none;border-radius:8px';
    frame.setAttribute('data-layout', "{'id':'INLINE'}");
    frame.setAttribute('data-trigger-type', 'alwaysShow');
    frame.setAttribute('data-activation-type', 'alwaysActivated');
    frame.setAttribute('data-deactivation-type', 'neverDeactivate');
    frame.setAttribute('data-form-name', 'DS Book a Demo');
    frame.setAttribute('data-layout-iframe-id', 'inline-' + formId);
    frame.setAttribute('data-form-id', formId);
    slot.appendChild(frame);
    const s = document.createElement('script'); s.src = 'https://link.msgsndr.com/js/form_embed.js'; s.async = true; document.body.appendChild(s);
    slot.hidden = false; form.hidden = true;
    return;
  }

  /* Option 2: post this form to a GHL Inbound Webhook */
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    const endpoint = String(cfg.demoFormEndpoint || '').trim();
    if (!/^https:\/\//i.test(endpoint)) {
      status.textContent = 'Online requests aren’t switched on yet. ' + fallback;
      status.className = 'form-status error'; return;
    }
    const d = Object.fromEntries(new FormData(form).entries());
    const consent = $('df-sms').checked;
    const data = {
      first_name: d.first_name, last_name: d.last_name, company_name: d.company_name,
      email: d.email, phone: d.phone, ds_spend_range: d.ds_spend_range || '', message: d.message || '',
      sms_consent: consent ? 'yes' : 'no',
      sms_consent_text: consent ? $('df-sms-text').textContent.replace(/\s+/g, ' ').trim() : '',
      sms_consent_version: consent ? CONSENT_VERSION : '',
      consent_timestamp: consent ? (consentTickedAt || new Date().toISOString()) : '',
      submitted_at: new Date().toISOString(),
      source: 'dreamsetter.net Book a Demo', page_url: location.href
    };
    submit.disabled = true; status.textContent = 'Sending…'; status.className = 'form-status';
    try {
      try {
        const res = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
        if (!res.ok) throw new Error('HTTP ' + res.status);
      } catch (err) {
        if (!(err instanceof TypeError)) throw err;
        /* The browser blocked reading the reply (CORS): send as a simple form post instead. */
        await fetch(endpoint, { method: 'POST', mode: 'no-cors', body: new URLSearchParams(data) });
      }
      form.reset(); consentTickedAt = '';
      status.textContent = 'Thanks! We got your request and will contact you to set up your demo.';
      status.className = 'form-status ok';
    } catch (err) {
      status.textContent = 'That didn’t go through. ' + fallback;
      status.className = 'form-status error';
    } finally { submit.disabled = false; }
  });
})();
