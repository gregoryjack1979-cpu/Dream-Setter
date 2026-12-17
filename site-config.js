/*
  Dream Setter — site contact settings.
  Leave a value empty ("") and the page hides that control instead of showing a dead link.

  bookingUrl        Optional https:// link to a calendar page, shown on the home page as "Book online".
  phone             Display format, e.g. "1-800-360-2182". Call only; the tel: link is built automatically.
  email             Customer-facing support address.

  Book a Demo page (dreamsetter.net/book-a-demo):
  demoFormEndpoint  Leave empty: on submit the page opens the visitor's email app with the request
                    and the SMS consent answer, addressed to the email above. Optional: an https
                    webhook URL to post the same data to instead.
*/
window.DreamSetterConfig = {
  bookingUrl: "",
  phone: "1-800-360-2182",
  email: "support@dreamsetter.net",
  demoFormEndpoint: ""
};
