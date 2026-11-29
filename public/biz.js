/* Fills the business details from business.js into any page:
   <span data-biz="legalName"></span>, data-biz="grievance.email", data-biz-href="mail|tel|wa" for links.
   Empty values become a "to come" placeholder; elements with data-biz-hide are hidden instead. */
(function () {
  var B = window.BIZ = window.BIZ || {};
  var get = function (k) { return k.split('.').reduce(function (o, p) { return o && o[p]; }, B) || (k === 'whatsapp' ? B.phone || '' : ''); };   // WhatsApp falls back to the phone number
  var fmtPhone = function (d) { d = String(d).replace(/\D/g, ''); return d.length === 12 && d.slice(0, 2) === '91' ? '+91 ' + d.slice(2, 7) + ' ' + d.slice(7) : (d ? '+' + d : ''); };
  window.BIZ.get = get; window.BIZ.fmtPhone = fmtPhone;
  window.BIZ.wa = function () { return String(B.whatsapp || B.phone || '').replace(/\D/g, ''); };
  document.querySelectorAll('[data-biz]').forEach(function (el) {
    var k = el.getAttribute('data-biz'), v = get(k), how = el.getAttribute('data-biz-href');
    if (!v) {
      if (el.hasAttribute('data-biz-hide')) { el.hidden = true; return; }
      if (el.hasAttribute('data-biz-keep')) { el.removeAttribute('href'); el.classList.add('off'); return; }   // a card that links once the value exists
      var tag = document.createElement('span'); tag.className = 'tbc'; tag.textContent = el.getAttribute('data-tbc') || 'to come';
      el.textContent = ''; el.appendChild(tag);
      if (el.tagName === 'A') el.removeAttribute('href');
      return;
    }
    var shown = /phone|whatsapp/i.test(k) ? fmtPhone(v) : v;
    if (!el.hasAttribute('data-biz-keep')) el.textContent = shown;
    if (how === 'mail') el.href = 'mailto:' + v;
    else if (how === 'tel') el.href = 'tel:+' + String(v).replace(/\D/g, '');
    else if (how === 'wa') el.href = 'https://wa.me/' + String(v).replace(/\D/g, '');
    else if (how === 'url') el.href = v;
  });
  // a note that only shows while details are still missing (e.g. "Business details will be listed here before bookings open")
  var missing = !(B.legalName && B.address && B.email && B.phone && B.grievance && B.grievance.name);
  document.querySelectorAll('[data-biz-missing]').forEach(function (el) { el.hidden = !missing; });
  var y = document.getElementById('yr'); if (y) y.textContent = new Date().getFullYear();
})();
