/* Dream Setter — Book a Demo form.
   Runs entirely on this page. On submit it opens the visitor's email app with the
   request, the SMS consent answer (yes/no) and the time, addressed to
   support@dreamsetter.net. If demoFormEndpoint is set in /site-config.js, it posts
   the same data there instead. */
(function () {
  'use strict';
  const cfg = Object.assign({ demoFormEndpoint: '', phone: '1-800-360-2182', email: 'support@dreamsetter.net' }, window.DreamSetterConfig || {});
  const $ = (id) => document.getElementById(id);
  const form = $('demo-form'), status = $('df-status'), submit = $('df-submit');
  const CONSENT_VERSION = '2026-12-v1';
  let consentTickedAt = '';
  $('df-sms').addEventListener('change', (e) => { consentTickedAt = e.target.checked ? new Date().toISOString() : ''; });

  function collect() {
    const d = Object.fromEntries(new FormData(form).entries());
    const consent = $('df-sms').checked;
    return {
      first_name: d.first_name, last_name: d.last_name, company_name: d.company_name,
      email: d.email, phone: d.phone, ds_spend_range: d.ds_spend_range || '', message: d.message || '',
      sms_consent: consent ? 'yes' : 'no',
      sms_consent_text: consent ? $('df-sms-text').textContent.replace(/\s+/g, ' ').trim() : '',
      sms_consent_version: consent ? CONSENT_VERSION : '',
      consent_timestamp: consent ? (consentTickedAt || new Date().toISOString()) : '',
      submitted_at: new Date().toISOString(),
      source: 'dreamsetter.net Book a Demo', page_url: location.href
    };
  }

  function emailRequest(data) {
    const lines = [
      'New demo request from dreamsetter.net/book-a-demo', '',
      'First name: ' + data.first_name,
      'Last name: ' + data.last_name,
      'Business name: ' + data.company_name,
      'Business email: ' + data.email,
      'Mobile phone: ' + data.phone,
      'Monthly lead spend: ' + (data.ds_spend_range || 'not given'),
      'Message: ' + (data.message || 'none'), '',
      'SMS consent: ' + (data.sms_consent === 'yes' ? 'YES' : 'NO (box not checked)'),
      data.sms_consent === 'yes' ? 'Consent given at: ' + data.consent_timestamp : '',
      data.sms_consent === 'yes' ? 'Consent wording (' + data.sms_consent_version + '): ' + data.sms_consent_text : '',
      'Submitted at: ' + data.submitted_at
    ].filter((l, i, a) => l !== '' || a[i - 1] !== '');
    const href = 'mailto:' + cfg.email
      + '?subject=' + encodeURIComponent('Demo request: ' + data.company_name)
      + '&body=' + encodeURIComponent(lines.join('\n'));
    const a = document.createElement('a'); a.href = href; a.hidden = true;
    document.body.appendChild(a); a.click(); a.remove();
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    const data = collect();
    const endpoint = String(cfg.demoFormEndpoint || '').trim();

    if (!/^https:\/\//i.test(endpoint)) {
      emailRequest(data);
      status.innerHTML = 'Thanks, ' + data.first_name.replace(/[<>&]/g, '') + '! Your email app is opening with your demo request. Press <strong>Send</strong> to finish. If it doesn’t open, email <a href="mailto:' + cfg.email + '">' + cfg.email + '</a> or call <a href="tel:+18003602182">' + cfg.phone + '</a>.';
      status.className = 'form-status ok';
      return;
    }

    submit.disabled = true; status.textContent = 'Sending…'; status.className = 'form-status';
    try {
      try {
        const res = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
        if (!res.ok) throw new Error('HTTP ' + res.status);
      } catch (err) {
        if (!(err instanceof TypeError)) throw err;
        await fetch(endpoint, { method: 'POST', mode: 'no-cors', body: new URLSearchParams(data) });
      }
      form.reset(); consentTickedAt = '';
      status.textContent = 'Thanks! We got your request and will contact you to set up your demo.';
      status.className = 'form-status ok';
    } catch (err) {
      status.textContent = 'That didn’t go through. Please call us at ' + cfg.phone + ' or email ' + cfg.email + '.';
      status.className = 'form-status error';
    } finally { submit.disabled = false; }
  });
})();
