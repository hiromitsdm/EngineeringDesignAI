/*
 * Google Analytics 4 for metistec.ai
 * Set the Measurement ID once here; every page loads this file.
 * While the ID is the placeholder, nothing is loaded or sent.
 *
 * Events sent (in addition to GA4 Enhanced Measurement page_view, scroll 90%, outbound clicks):
 *   cta_click        – any .btn-primary / .btn-secondary / [data-track] link or button
 *   generate_lead    – "Request a Demo" form submit (key event)
 *   contact_click    – mailto: links
 *   language_switch  – EN / 日本語 toggle
 *   scroll_depth     – 25 / 50 / 75 / 100 % of the page
 */
(function () {
  var GA_MEASUREMENT_ID = 'G-P5LKK36Q2Y';
  if (!/^G-[A-Z0-9]+$/.test(GA_MEASUREMENT_ID) || GA_MEASUREMENT_ID === 'G-XXXXXXXXXX') return;
  // Only the live site reports; Netlify previews and localhost stay out of the data.
  if (!/(^|\.)metistec\.ai$/.test(location.hostname)) return;

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_MEASUREMENT_ID;
  document.head.appendChild(s);

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', GA_MEASUREMENT_ID);

  function label(el) {
    return (el.getAttribute('data-track') || el.getAttribute('data-i18n') || el.textContent || '')
      .trim().slice(0, 80);
  }

  document.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('a, button');
    if (!el) return;
    var href = el.getAttribute('href') || '';

    if (el.classList.contains('form-submit')) {
      gtag('event', 'generate_lead', { form_id: 'demoForm', page_path: location.pathname });
    } else if (el.hasAttribute('data-lang')) {
      gtag('event', 'language_switch', { language: el.getAttribute('data-lang') });
    } else if (href.indexOf('mailto:') === 0) {
      gtag('event', 'contact_click', { link_text: label(el), page_path: location.pathname });
    } else if (el.matches('.btn-primary, .btn-secondary, [data-track]')) {
      gtag('event', 'cta_click', {
        cta_label: label(el),
        cta_target: href,
        page_path: location.pathname
      });
    }
  }, true);

  var marks = [25, 50, 75, 100], sent = {};
  function onScroll() {
    var doc = document.documentElement;
    var max = doc.scrollHeight - window.innerHeight;
    if (max <= 0) return;
    var pct = (window.scrollY / max) * 100;
    marks.forEach(function (m) {
      if (pct >= m - 1 && !sent[m]) {
        sent[m] = true;
        gtag('event', 'scroll_depth', { percent_scrolled: m, page_path: location.pathname });
      }
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
})();
