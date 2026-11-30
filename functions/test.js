// npm test: checks the booking rules and Razorpay signature checks without Firebase or the internet.
const assert = require('assert');
const path = require('path');
const crypto = require('crypto');
const core = require('./core');

const data = core.load(path.join(__dirname, '..', 'public'));   // the website's own files
const P = data.PAY;
const today = new Date(Date.UTC(2026, 10, 26)), T = '2026-11-26';
const plain = o => JSON.parse(JSON.stringify(o));
const L = data.OFFERS.ladakh[0];   // a fixed departure from the sheet
const ok = { place: 'ladakh', offer: 0, pax: 2, start: L.start, name: 'Asha Rao', email: 'asha@example.com' };

// the price comes from the server's copy of the offers, whatever the browser says
const b = core.validate({ ...ok, amount: 1 }, data, today);
assert.strictEqual(b.pricePerPerson, data.OFFERS.ladakh[0].price);
assert.deepStrictEqual(b.quote, plain(P.quote('ladakh', L.price, 2, L.start, T)));
assert.strictEqual(Object.getPrototypeOf(b.quote), Object.prototype);   // Firestore only stores plain objects
assert.strictEqual(b.end, L.end);   // the departure's own last day
assert.strictEqual(b.kind, 'domestic');

// policy doc rules (pay-config.js), GST off for now
let q = plain(P.quote('ladakh', 100000, 2, '2027-06-01', T));   // domestic: ₹10k per person deposit, balance 30 days out, no TCS
assert.deepStrictEqual([q.kind, q.trip, q.tcs, q.total, q.now, q.later, q.dueBy], ['domestic', 200000, 0, 200000, 20000, 180000, '2027-05-02']);
q = plain(P.quote('taiwan', 200000, 2, '2027-06-01', T));       // international: 25% deposit + 2% TCS at booking, balance 60 days out
assert.deepStrictEqual([q.kind, q.trip, q.tcs, q.total, q.deposit, q.now, q.later, q.dueBy], ['international', 400000, 8000, 408000, 100000, 108000, 300000, '2027-04-02']);
q = plain(P.quote('bhutan', 60000, 1, '2027-06-01', T));         // 25% of 60k = 15k, below the ₹25k per-person minimum (Bhutan counts as international)
assert.strictEqual(q.deposit, 25000);
P.schengen.push('russia');                                        // a Schengen-visa trip (none in FY28): balance 90 days out
q = plain(P.quote('russia', 200000, 1, '2027-06-01', T));
assert.strictEqual(q.dueBy, '2027-03-03');
P.schengen.pop();
q = plain(P.quote('taiwan', 200000, 1, '2027-01-10', T));         // inside the 60-day window: pay in full
assert.deepStrictEqual([q.now, q.later, q.dueBy], [q.total, 0, null]);
assert.strictEqual(core.paidStatus(q), 'paid');
const saved = P.gstPct; P.gstPct = 5;                                // GST, once the CA sets it, flows into total, deposit and TCS
q = plain(P.quote('taiwan', 100000, 1, '2027-06-01', T));
assert.deepStrictEqual([q.gst, q.tcs, q.total, q.now], [5000, 2100, 107100, 25000 + 1250 + 2100]);
P.gstPct = saved;

// bad bookings are refused with a reason a person can read
const refuse = (patch, re) => assert.throws(() => core.validate({ ...ok, ...patch }, data, today), e => e instanceof core.BadRequest && re.test(e.message));
refuse({ place: 'atlantis' }, /place/);
refuse({ place: '__proto__' }, /place/);
refuse({ offer: 9 }, /way/);
refuse({ offer: '0.5' }, /way/);
refuse({ pax: 0 }, /Travellers/);
refuse({ pax: 9 }, /Travellers/);
refuse({ start: '2027-06-01' }, /departures/);
assert.throws(() => core.validate(ok, data, new Date(L.start + 'T00:00:00Z')), /two weeks/);   // booking closes two weeks before boarding                    // not this trip's date
refuse({ place: 'srilanka', start: data.OFFERS.srilanka[0].start }, /no price/);
refuse({ start: 'soon' }, /boarding date/);
refuse({ name: '  ' }, /name/);
assert.strictEqual(P.kindOf('nepal'), 'international');
assert.strictEqual(P.kindOf('spiti'), 'domestic');
refuse({ email: 'nope' }, /email/);

// every trip on the site has offers, inclusions and a kind
const ctx = { window: {} }; require('vm').createContext(ctx);
require('vm').runInContext(require('fs').readFileSync(path.join(__dirname, '..', 'public', 'inclusions.js'), 'utf8'), ctx);
for (const place of Object.keys(data.OFFERS)) assert.ok(ctx.window.INCLUSIONS[place], 'inclusions for ' + place);

// Razorpay signatures
const secret = 'test_secret';
const sig = crypto.createHmac('sha256', secret).update('order_1|pay_1').digest('hex');
assert.ok(core.paymentSignatureOk('order_1', 'pay_1', sig, secret));
assert.ok(!core.paymentSignatureOk('order_1', 'pay_2', sig, secret));
assert.ok(!core.paymentSignatureOk('order_1', 'pay_1', sig.slice(1), secret));
assert.ok(!core.paymentSignatureOk('order_1', 'pay_1', sig, ''));
const raw = Buffer.from('{"event":"payment.captured"}');
const hook = crypto.createHmac('sha256', 'hook').update(raw).digest('hex');
assert.ok(core.webhookSignatureOk(raw, hook, 'hook'));
assert.ok(!core.webhookSignatureOk(raw, hook, 'other'));

console.log('all payment checks passed');
