/* Payments and the money rules of a booking, in one place.
   The site AND the server (functions/) both read this file, so what the customer sees is exactly what they are charged.
   The rules follow the booking policy doc ("Unbucketlist – Booking, Cancellation, EMI & Privacy Policy", 31 Oct 2026). DRAFT until
   the lawyer and CA sign off. While `on` is false the booking form stays a request (no payment). To go live: docs/payments.md.
   Only the PUBLIC Razorpay key id ever goes here; the secret key lives in Firebase secrets, never in the website. */
window.PAY = {
  on: false,                 // flip to true once the Razorpay account and the server functions are live
  provider: 'razorpay',
  keyId: '',                 // rzp_test_… while testing, then rzp_live_…
  api: '',                   // where the server functions answer, e.g. 'https://asia-south1-unbucketlist-co.cloudfunctions.net'
  business: 'Unbucketlist',  // the name shown in the Razorpay payment window

  domestic: ['apricot', 'ladakh', 'zanskar', 'gurez', 'spiti', 'ziro', 'odisha', 'nagaland', 'mizoram', 'andaman', 'kutch', 'meghalaya'],   // trips in India; every other place is international (Nepal and Bhutan too, for TCS)
  schengen: [],                                  // international trips needing a Schengen visa: balance due earlier (none in FY28)

  gstPct: 0,                 // GST on the package: set once the CA confirms the rate (0 hides the line)
  tcsPct: 2,                 // TCS on overseas packages (flat 2% from 1 Apr 2026), collected in full at booking against the traveller's PAN
  deposit: {
    domestic: { perPerson: 10000 },                     // ₹10,000 per person
    international: { pct: 25, minPerPerson: 25000 },    // 25% of the land price, at least ₹25,000 per person
  },
  balanceDays: { domestic: 30, international: 60, schengen: 90 },   // balance due this many days before boarding; inside it, pay in full
  coolingOffHours: 48,
  refundWorkingDays: 7,                               // cash refunds reach the original payment mode within this many working days
  swapByDays: { domestic: 21, international: 45 },    // free swap to a friend, named at least this many days out
  dateChangeDays: { domestic: 45, international: 60 },// one free move to another departure (within 12 months) if asked this early
  creditNoteMonths: 12,
  weCancelCreditPct: 105,                             // if we cancel: 100% refund, or this much as a credit note
  // cancellation by the traveller: [from this many days out, label, charge]
  cancellation: {
    domestic: [[45, '45 days or more', 'Lose the deposit, or keep 100% as a credit note'], [30, '44 to 30 days', '30% of the trip price'],
      [15, '29 to 15 days', '60% of the trip price'], [0, '14 days or less, or no-show', '100%']],
    international: [[60, '60 days or more', 'Lose the deposit, or keep 100% as a credit note'], [45, '59 to 45 days', '40% of the trip price'],
      [30, '44 to 30 days', '70% of the trip price'], [0, '29 days or less, or no-show', '100%']],
  },
};

window.PAY.kindOf = place => (window.PAY.domestic.indexOf(place) >= 0 ? 'domestic' : 'international');

/* The price of a booking in whole rupees, and what is paid now and later.
   start / today: 'YYYY-MM-DD' (boarding date, and today). Booking inside the balance window = pay everything now. */
window.PAY.quote = function (place, pricePerPerson, pax, start, today) {
  const P = window.PAY, kind = P.kindOf(place), schengen = P.schengen.indexOf(place) >= 0;
  const trip = pricePerPerson * pax;
  const gst = Math.round(trip * (P.gstPct || 0) / 100);
  const tcs = kind === 'international' ? Math.round((trip + gst) * (P.tcsPct || 0) / 100) : 0;
  const total = trip + gst + tcs;
  const d = P.deposit[kind];
  const deposit = Math.min(trip, d.perPerson ? d.perPerson * pax : Math.max(Math.round(trip * d.pct / 100), (d.minPerPerson || 0) * pax));
  const balanceDays = schengen ? P.balanceDays.schengen : P.balanceDays[kind];
  const DAY = 864e5, daysOut = start && today ? Math.round((Date.parse(start) - Date.parse(today)) / DAY) : Infinity;
  const inWindow = daysOut <= balanceDays;
  const now = inWindow ? total : Math.min(total, deposit + Math.round(deposit * (P.gstPct || 0) / 100) + tcs);
  const dueBy = start ? new Date(Date.parse(start) - balanceDays * DAY).toISOString().slice(0, 10) : null;
  return { kind, schengen, trip, gst, tcs, total, deposit, now, later: total - now, balanceDays, dueBy: now < total ? dueBy : null };
};
