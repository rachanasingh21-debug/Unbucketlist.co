/* What each trip includes, and what it doesn't. DRAFT, built from the competitor scan and the booking policy doc
   ("Unbucketlist – Booking, Cancellation, EMI & Privacy Policy", 31 Oct 2026) and each trip's own day plan.
   Edit freely: the destination page and the booking terms read straight from here.
   Whether a trip is domestic or international (and Schengen) lives in pay-config.js, with the money rules it decides.
   Lines in COMMON apply to every trip of that kind; `inc` / `exc` / `know` add the trip's own. */
window.INCLUSIONS = {
  COMMON: {
    domestic: {
      inc: ['Stays for every night of the trip, twin sharing', 'Breakfast every day', 'All road transfers in the plan, with a driver',
        'An Unbucketlist trip leader for the whole trip', 'Entry tickets and experiences named in the day plan'],
      exc: ['Flights or trains to the start and from the end (booked at actual if you want us to)', 'Lunches, and meals not listed',
        'Tips, laundry, phone and personal shopping', 'Anything marked optional in the day plan', 'GST, shown separately at booking'],
      know: [],
    },
    international: {
      inc: ['Stays for every night of the trip, twin sharing', 'Breakfast every day', 'Airport pick-up and drop on the group days, and all transfers in the plan',
        'An Unbucketlist trip leader from India, plus local guides where named', 'Entry tickets and experiences named in the day plan'],
      exc: ['International flights (booked at actual if you want us to)', 'Visa fees and processing (we help with the paperwork)',
        'Travel insurance (mandatory; we can arrange it at actual)', 'Lunches, and meals not listed', 'Tips, laundry, phone and personal shopping',
        'GST and TCS, shown separately at booking'],
      know: ['TCS (tax collected at source) on overseas packages is deposited against your PAN; you claim it back in your income-tax return.'],
    },
  },
  ladakh: {
    inc: ['Acclimatisation days in Leh before going higher', 'SUV with a driver over Khardung La and Chang La', 'Camp nights at Nubra and Pangong as in the plan',
      'Guided stargazing at Hanle', 'Oxygen cylinder and first-aid kit in every vehicle'],
    exc: ['Inner Line Permits and the Ladakh environment fee, at actual', 'Motorbike fuel and damage deposit (two-wheel trip)'],
    know: ['High altitude: travel insurance that covers altitude is mandatory.', 'You fill a short health declaration before the trip (altitude, medication).'] },
  rajasthan: {
    inc: ['Heritage hotels in Jaipur, Jodhpur and Udaipur', 'A night at a desert camp with dinner and a camel ride', 'Fort and palace entries in the plan'],
    exc: ['Camera fees at monuments'],
    know: ['Desert nights are cold from November to February; bring a warm layer.'] },
  kyoto: {
    inc: ['A night in a ryokan with a kaiseki dinner', 'Tea ceremony in Kyoto', 'Day trip to Nara', 'IC transport card for trains and buses in the plan'],
    exc: ['Japan visa fee'],
    know: ['Japanese visa for Indian passports: apply 4–6 weeks before; we share the document list.'] },
  santorini: {
    inc: ['Cave or cliffside hotel in Fira or Oia', 'Volcanic winery tasting', 'Catamaran day to the volcano with lunch on board'],
    exc: ['Schengen visa fee', 'Ferry or flight to Naxos is included only on the Santorini & Naxos way'],
    know: ['Schengen visa: apply 6–8 weeks before; balance is due 90 days out so the visa file is complete.'] },
  lofoten: {
    inc: ['Rorbu fishing-cabin stays', 'Guided kayak at Reine', 'Sea eagle safari from Henningsvær', 'A guided northern-lights night (winter departures)'],
    exc: ['Schengen visa fee', 'Flights within Norway to Leknes, at actual'],
    know: ['Northern lights depend on the sky; the guided night is included, a sighting cannot be promised.'] },
  iceland: {
    inc: ['Golden Circle and south-coast road trip with a driver', 'Guided glacier hike on Sólheimajökull, with crampons', 'Boat on the Jökulsárlón ice lagoon', 'Blue Lagoon entry on the last day'],
    exc: ['Schengen visa fee'],
    know: ['Weather can close roads; the trip leader re-routes the day when it does.'] },
  maldives: {
    inc: ['Seaplane transfer from Malé and back', 'Villa stay with all meals at the resort', 'House-reef snorkel gear', 'Private sandbank picnic'],
    exc: ['Green tax (paid at the resort, at actual)'],
    know: ['Visa on arrival for Indian passports; carry your return ticket and stay confirmation.'] },
  serengeti: {
    inc: ['Lodges and tented camps in the parks', 'All meals on safari days', '4×4 game drives with a driver-guide', 'Park and Ngorongoro Crater fees', 'Maasai village visit'],
    exc: ['Tanzania visa fee', 'Sunrise balloon safari (optional, at actual)', 'Yellow-fever certificate if your route needs one'],
    know: ['Bags on safari are soft-sided and limited to about 15 kg for the vehicles.'] },
  bali: {
    inc: ['Villa stay in Ubud and a cliffside stay in Uluwatu', 'Temple visits with a local guide', 'A surf lesson at Padang Padang', 'Boat day to Nusa Penida'],
    exc: ['Bali tourist levy and visa on arrival fee, at actual'],
    know: ['Temples ask for covered shoulders and a sarong; we bring sarongs.'] },
  peru: {
    inc: ['Train to Aguas Calientes and back', 'Machu Picchu entry and a guided citadel visit', 'Sacred Valley transfers', 'Rainbow Mountain day with a guide'],
    exc: ['Peru visa fee if your passport needs one', 'Inca Trail permit is included only on the Inca Trail way'],
    know: ['High altitude in Cusco: we build in an easy first day. Insurance must cover altitude.'] },
  morocco: {
    inc: ['Riad stays in Marrakech and Fes', 'Desert camp at Merzouga with dinner and a camel ride', 'Berber village lunch in the Atlas', 'Guided medina walks'],
    exc: ['Morocco visa or e-visa fee'],
    know: ['Dress for the medina: covered shoulders and knees are polite.'] },
  newzealand: {
    inc: ['Milford Sound cruise', 'Hooker Valley walk with a guide', 'Stargazing at Lake Tekapo', 'Road trip with a driver between towns'],
    exc: ['New Zealand visa fee'],
    know: ['New Zealand visa for Indian passports: apply 6–8 weeks before.'] },
  patagonia: {
    inc: ['Torres del Paine park entry', 'Guided hike to Base Torres', 'Boat to the Grey Glacier ice face', 'Welcome asado in Puerto Natales'],
    exc: ['Chile visa fee if your passport needs one', 'Flights to Punta Arenas, at actual', 'Refugio upgrades on the W Trek'],
    know: ['Patagonian wind is real: layers and a shell jacket matter more than warmth.'] },
};
