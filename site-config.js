/*
  Dream Setter — site contact settings.
  Leave a value empty ("") and the page hides that control instead of showing a dead link.

  bookingUrl        Optional https:// link to a calendar page, shown on the home page as "Book online".
  phone             Display format, e.g. "1-800-360-2182". Call only; the tel: link is built automatically.
  email             Customer-facing support address.

  Book a Demo page (dreamsetter.net/book-a-demo) — how submissions reach GoHighLevel.
  Fill in ONE of these two:

  demoFormEndpoint  GHL workflow "Inbound Webhook" trigger URL (https://services.leadconnectorhq.com/hooks/...).
                    The page's own form posts to it. Keeps the exact consent wording shown on the page.
  ghlFormId         ID of the GHL form "DS Book a Demo" (the part after /widget/form/ in its share link).
                    When set, the GHL form is embedded in place of the page's own form, so that GHL form
                    must carry the same fields and the same consent wording, with the SMS box unticked
                    and not required.
*/
window.DreamSetterConfig = {
  bookingUrl: "",
  phone: "1-800-360-2182",
  email: "support@dreamsetter.net",
  demoFormEndpoint: "",
  ghlFormId: ""
};
