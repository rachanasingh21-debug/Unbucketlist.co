/* What each trip includes, and what it doesn't. DRAFT, built from the booking policy doc
   ("Unbucketlist – Booking, Cancellation, EMI & Privacy Policy", 31 Oct 2026) and each trip's day plan in the Itinerary Builder FY28 sheet
   (the sheet's Inclusions / Exclusions columns are still empty: once filled, copy them here).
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
  apricot: {
    inc: ['Two easy days in Leh before going higher', 'A homestay night with a Brokpa family in Dha-Hanu', 'SUV with a driver over Khardung La',
      'A night in Turtuk', 'Oxygen cylinder and first-aid kit in every vehicle'],
    exc: ['Inner Line Permits and the Ladakh environment fee, at actual'],
    know: ['High altitude (3,500 m in Leh): travel insurance that covers altitude is mandatory.', 'You fill a short health declaration before the trip (altitude, medication).',
      'Blossom depends on the spring; mid-April is usually the peak.'] },
  nepal: {
    inc: ['Teahouse lodges on the trek, twin sharing where available', 'All meals on the trek', 'A licensed trekking guide and porters (one porter for two trekkers)',
      'ACAP entry and TIMS card', 'Transfers between Pokhara and the trailhead'],
    exc: ['Flights to and from Pokhara', 'Hot showers, charging and Wi-Fi at the lodges', 'A porter of your own (on request)'],
    know: ['A challenging trek: 6 to 7 hours of walking most days, up to 4,130 m. Train for it.', 'Indians need no visa for Nepal: carry a passport or voter ID.',
      'Insurance must cover trekking to 4,500 m.'] },
  kyrgyzstan: {
    inc: ['Guesthouses and a yurt or hot-spring stay as in the plan', 'Breakfast and dinner every day', 'An English-speaking local guide',
      'The eagle-hunter demonstration and the felt workshop', 'Hot-spring entry at Altyn-Arashan'],
    exc: ['The Kyrgyz e-visa fee'],
    know: ['Indians need an e-visa: apply at least three weeks before boarding.', 'Roads are long and sometimes rough; days include 3 to 5 hours of driving.'] },
  ladakh: {
    inc: ['Two easy days in Leh before going higher', 'SUV with a driver over Khardung La and along the Shyok', 'Camp nights at Nubra and Pangong as in the plan',
      'Guided stargazing at Hanle', 'Oxygen cylinder and first-aid kit in every vehicle'],
    exc: ['Inner Line Permits and the Ladakh environment fee, at actual'],
    know: ['High altitude (up to 4,500 m at Hanle and Tso Moriri): travel insurance that covers altitude is mandatory.',
      'You fill a short health declaration before the trip (altitude, medication).'] },
  bali: {
    inc: ['A scooter for every rider, with helmets and insurance', 'A ride leader and a support vehicle for luggage', 'The Batur sunrise trek with a local guide',
      'A cooking class in Ubud', 'Snorkel gear at Amed'],
    exc: ['Fuel', 'The scooter damage deposit', 'Bali’s tourist levy, paid on arrival'],
    know: ['Riders need an International Driving Permit with a motorcycle endorsement. Not riding? Ride pillion or in the support car.',
      'Indians get a visa on arrival (or e-VOA online).'] },
  zanskar: {
    inc: ['SUV with a driver from Manali to Padum and back', 'Guesthouse and homestay nights as in the plan', 'A local guide for the walk to Phugtal',
      'Oxygen cylinder and first-aid kit in every vehicle'],
    exc: ['Monastery donations'],
    know: ['High passes and long drives: travel insurance that covers altitude is mandatory.', 'We check the Shinku La road two weeks before departure.'] },
  gurez: {
    inc: ['A houseboat night in Srinagar', 'Guesthouse and host-family nights in Gurez and Lolab', 'SUV with a driver over Razdan Pass',
      'The police and army registration for Gurez and Keran (we handle it)'],
    exc: ['Shikara rides not in the plan'],
    know: ['Gurez and Keran are border areas: carry original ID; plans can change at short notice on official advice.'] },
  spiti: {
    inc: ['Overnight bus from Delhi to Shimla and from Manali back to Delhi', 'Tempo traveller or SUV with a driver through Kinnaur and Spiti',
      'A homestay night in Komic or Langza', 'A camp night at Chandratal'],
    exc: ['Monastery donations'],
    know: ['Altitudes up to 4,500 m: travel insurance that covers altitude is mandatory.', 'Long mountain drives; we keep the pace easy.'] },
  ziro: {
    inc: ['Apatani homestay nights in Ziro', 'Festival passes for the Ziro Festival of Music', 'Road transfers from Guwahati and back',
      'A guided village walk in Hong and Hari'],
    exc: ['Food and drinks at the festival'],
    know: ['Arunachal needs an Inner Line Permit (online, about a week); we apply for you.', 'Festival nights are cold; bring layers.'] },
  mongolia: {
    inc: ['Ger camps and a night with a nomad family', 'All meals outside Ulaanbaatar', 'A 4x4 or van with a driver and an English-speaking guide',
      'National park fees at Terelj and Hustai', 'A camel ride at Elsen Tasarkhai and a throat-singing show'],
    exc: ['The Mongolia visa fee'],
    know: ['Remote and cold at night (below zero in October): we send a packing list.', 'Visa rules for Indians are being confirmed with the embassy.'] },
  kazakhstan: {
    inc: ['A village guesthouse in Saty', 'SUV with a driver to Charyn, Kolsai and Kaindy', 'Park fees for Charyn and the Kolsai lakes',
      'The Shymbulak cable car'],
    exc: [],
    know: ['Indians can visit Kazakhstan visa-free for short stays (we confirm the rule before you book).'] },
  taiwan: {
    inc: ['Train and high-speed rail tickets in the plan', 'The Alishan forest railway', 'A local guide at Taroko', 'Bicycle hire at Sun Moon Lake'],
    exc: ['The Taiwan visa or eVisa fee'],
    know: ['Indians need a visa or eVisa for Taiwan: apply three to four weeks ahead.'] },
  hongkong: {
    inc: ['The ferry to Macau and back', 'The Ngong Ping cable car on Lantau', 'A guided food crawl in Sham Shui Po', 'An Octopus card with travel credit'],
    exc: [],
    know: ['Hong Kong needs a free pre-arrival registration for Indians; we help you fill it.'] },
  odisha: {
    inc: ['Passes for two nights of the Konark Dance Festival', 'A dawn boat on Chilika to see the dolphins', 'A visit to the Raghurajpur painters',
      'A guide for the Bhubaneswar and Konark temples'],
    exc: ['Temple donations'],
    know: ['Non-Hindus cannot enter the Jagannath temple in Puri; we see it from outside.'] },
  nagaland: {
    inc: ['Homestay nights in Kigwema and Khonoma', 'Hornbill Festival entry on two days', 'A local guide from each village',
      'The Glory Peak sunrise walk'],
    exc: [],
    know: ['Nagaland needs an Inner Line Permit (online); we apply for you.', 'Pfutsero nights go below freezing in December; bring warm layers.'] },
  mizoram: {
    inc: ['The Christmas community feast and the New Year’s feast', 'A local host in Aizawl for Christmas and New Year', 'A visit to the Thenzawl weavers',
      'The Reiek ridge hike'],
    exc: [],
    know: ['Mizoram needs an Inner Line Permit (online or on arrival at Lengpui); we arrange it.', 'Shops close on Christmas Day and Sundays: it’s a quiet, family day.'] },
  andaman: {
    inc: ['Ferries between Port Blair, Havelock and Neil', 'A PADI try-dive or a snorkel trip at Havelock', 'Bicycles on Neil', 'The Cellular Jail light show'],
    exc: ['Extra dives and water sports'],
    know: ['Try-dives need a short medical form; snorkelling is the easy alternative.', 'Ferries depend on the weather; we keep a spare half day.'] },
  kutch: {
    inc: ['A tent at the Rann Utsav or a bhunga near Dhordo', 'The Rann permit', 'A jeep safari in the Little Rann',
      'Visits to the Bhujodi and Ajrakhpur artisans', 'Kites on Uttarayan'],
    exc: ['Rann Utsav add-ons (parasailing, ATVs)'],
    know: ['The White Rann is cold at night in January; bring a warm layer.'] },
  russia: {
    inc: ['The Sapsan train from Moscow to St Petersburg', 'A husky ride and a log-cabin night in Karelia', 'Hermitage and Peterhof entries',
      'A ballet ticket in St Petersburg', 'A banya visit'],
    exc: ['The Russia e-visa fee'],
    know: ['Apply for the unified e-visa at least four weeks out.', 'Indian cards don’t work in Russia: we share a cash plan before you go.',
      'It will be −10 to −20°C: we send a cold-weather kit list.'] },
  srilanka: {
    inc: ['The Kandy to Ella train', 'A jeep safari in Yala', 'Sigiriya or Pidurangala entry', 'A guided walk in Galle Fort'],
    exc: ['The Sri Lanka ETA fee'],
    know: ['Indians apply for an ETA online before travel.'] },
  meghalaya: {
    inc: ['A village night in Nongriat', 'A riverside camp at Shnongpdeng', 'A local Khasi guide for the root-bridge trek', 'A live-music evening in Shillong'],
    exc: ['Boating and water sports at Shnongpdeng'],
    know: ['The walk to Nongriat is about 3,500 steps down and back up: moderate fitness needed.'] },
  bhutan: {
    inc: ['Bhutan’s Sustainable Development Fee for Indians', 'A licensed Bhutanese guide throughout (required by law)', 'A farmhouse night in Phobjikha',
      'Dzong and monastery entries', 'A hot-stone bath in Paro'],
    exc: [],
    know: ['Indians need a passport or voter ID; no visa.', 'The Tiger’s Nest hike takes 4 to 5 hours up and down.'] },
};
