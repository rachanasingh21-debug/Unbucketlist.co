# Unbucketlist.co

Static travel site on Firebase Hosting. Files served from `public/` (no build step).

## Standing rule: deploy after every major change

After every major change (a new section, feature, design change, or new content/photos),
commit, push, and **deploy to Firebase Hosting** without waiting to be asked:

1. Check the change locally first (serve `public/` over HTTP, e.g. `python3 -m http.server`, and load it in a browser; no console errors).
2. Commit and push to the working branch.
3. Deploy: `firebase deploy --only hosting` (or the Firebase MCP `firebase_deploy` tool with `only: "hosting"`), then confirm the deploy finished successfully.
4. Tell the user it is live at https://unbucketlist-co.web.app.

Small fixes (typos, one-line tweaks) can be batched into the next deploy.

## Project facts
- Firebase project / hosting site: `unbucketlist-co` (owner account: the user's Google account). Config in `firebase.json` and `.firebaserc`.
- REAL TRIPS come from the client's Claude Sheet "Unbucketlist Itinerary Builder FY28" (https://claude.ai/artifact/WXTAFJaExHaSp9V6So4Stn; tabs Trips,
  Website, Itinerary). Re-sync: read those three tabs with the Claude Docs connector, save each as a JSON list of rows (first row = headers) in a scratch
  folder (trips.json, website.json, itin.json), run `python3 tools/sheet_to_site.py <folder>`. It writes `public/offers.js` (GENERATED: each place's
  fixed departures with dates, days, price, batch, headline, highlights, difficulty, day plan) and `tools/sheet/fy28-public.json`. Only public
  columns are exported: never publish costs, margins, competitor notes, visa notes from the sheet or people's names (Captain). Run status
  "Dropped" = left out, "Pick one" = provisional ("Dates to be confirmed"). A new trip ID needs a place in `PLACE` in the script; planning notes
  that must not show go in `INTERNAL`; trips without overnight bases get them in `BASES`.
- `public/places.js`: the 22 places (one per trip product; Gurez Jun+Sep and Kyrgyzstan May+Oct are one place with two departures; the two Ladakh
  trips are separate places `apricot` and `ladakh`): name, region, tag, hook, story, dot position, fallback colours. `app.js` builds `TRIPS` from
  places.js + offers.js, in departure order (`t.deps`, `t.when`, `t.next`, `t.fromText`; Sri Lanka has no price yet: "Price coming soon", booking off).
- `public/app.js`: TRIPS, reels, story banners, destination pages.
- `public/facts.js`: facts and pull-quotes per destination for the story banners (all files below are keyed by the place ids in places.js).
- `public/media/`: Wikimedia Commons photos, 3 per place; `credits.json` is the source of truth. `python3 tools/fetch_photos.py <place> "query|Caption" ...`
  finds free-licence landscape photos, saves them and regenerates `photos.js` (`--js` only regenerates). Keep photo credits (licences require attribution).
- Front page hero is an illustrated, zoomable flat map (`public/map.js`, canvas). No globe, no satellite data, no month strip, no photo pins (the user rejected those).
  Coastlines: Natural Earth via world-atlas, pre-converted to `public/data/land-110.json`, `land-50.json`, `land-detail.json` (10m, clipped around each destination).
  Natural look: relief layers built from open elevation data (AWS Terrain Tiles) with designed colours (climate-style greenness, region tints,
  height tints, latitude-aware snowline, NW sun). Current look: **relief**, matched to the client's reference (Kuzeyoku "Relief Style World
  Map (Flat Ocean)" wall maps): seafoam sea with soft sea-floor relief, olive/sage lowlands, sand deserts, tan uplands, taupe plateaus, white ice,
  crisp low-sun hillshade, land casting a teal shadow onto the sea, atlas lettering (continents in spaced caps, seas in italics).
  Regional colour: NASA Blue Marble (GIBS tiles) is used only as a hidden colour guide (albedo), graded in Lab space into the reference tones
  (`grade` in the relief look: lightness lift, olive hue shift, chroma), so greens/browns vary by region (Siberia vs Europe vs Sahel vs Australia).
  Lakes come from that colour data (`LOOK.dataLakes`); only signature lakes with a colour in routes.js (Pangong, Tso Moriri) are drawn by hand.
  Projection: Web Mercator (like the reference and Google Maps). In map.js the map's y is `MY(lat)` (= -mercator(lat) in degree units);
  never use -lat for a screen position. World imagery is a pyramid: `m/0.webp` overview + 1024 px tiles at 4096 and 8192 px (`drawWorld`,
  loaded only where you look, LRU of 40; levels 0-1 are built gentler via `soft` in the relief look because the client found the strong
  mountains scary on the front page; level 2 fades in with zoom), then per-destination close-ups (also Mercator) fade in at k 9-20. `LOOK.calm` turns off the dusk tint and tilt-shift blur and
  keeps the vignette light: the client wants the colours clean, like the printed reference. Prices are INR (`money()` in app.js).
  Earlier looks (vivid, satellite) are in git history; `LOOKS.satellite` / `LOOKS.vivid` stay defined in map.js. Only `public/data/looks/relief/`
  ships. Rebuild with `python3 tools/build_relief.py relief world crops` (needs tools/mapdata.json next to it).
  Rebuild with `tools/build_relief.py` (see `tools/README.md`). The user asked for a natural, Google-Earth-like feel: no drawn triangle mountains/trees.
  Each destination's journey (stops with day notes and kind) and lakes/patches are in `public/routes.js`.
  Flow (rebuilt after a phone walkthrough): hero with a dark scrim -> tap a place -> fly in -> arrival title -> journey draws -> slim place bar
  (opens into a sheet). One pop-up design (`#mapPop`) pinned to its map spot: stops (with Prev/Next to walk the journey) and wild things.
  Breadcrumb "World > Place" exits. + / - zoom towards the place. Never name a state class `sheet` on the map: `.sheet` is the destination page.
- Brand vocabulary (use everywhere): BUCKET LIST = saved places ("My bucket list", "+ My bucket list"), UNBUCKET = book / go
  ("Unbucket this for me"), and the four things a place gives you: GO (stops), TASTE (food), EXPLORE (wild things), TAKE AWAY (keepsakes, feelings).
  `public/bucket.js` holds TASTE and TAKE AWAY per place (tied to stop names) and time zones. No "wishlist", "save", "itinerary", hearts.
- Header pill opens the place finder (`#finder`); the bucket icon opens "My bucket list" in the same panel.
- `public/wildlife.js`: 3-5 real wildlife spots per destination (EXPLORE): dots that bloom into badges as you zoom in; tap for the story.
- `public/offers.js`: GENERATED from the sheet (see above): the fixed departures, shown under 02 Dates & prices and in the booking form.
- Destination pages are a full-screen overlay routed by hash (`#ladakh`). They read in five numbered steps, most important first, with a sticky
  numbered nav: 01 Go (route schematic + day by day with real dates, from the chosen departure; places with two departures get a date switcher;
  each day carries small TASTE/EXPLORE/TAKE AWAY chips, tap to read), 02 Dates & prices (one card per departure: dates, headline, highlights,
  group size, difficulty, price, Choose), 03 Taste · Explore · Take away (small cards that keep the one-line story: a swipeable row on phones, three columns on
  laptops; the client liked the explanations, not bare chips), 04 The story (banner), 05 Unbucket it (form). The client asked for
  small chips, not big cards: the itinerary is the most important thing on the page.
- World view shows only the place dots (aqua, thin white ring, soft aqua pulse): no names (the client found a wall of label cards cluttered on
  phones). Names fade in quickly once you zoom in (`nameA`, short ramp so they're never half see-through), pop up for the place the little plane
  is landing on (`planeA`), always show for bucket-list places. Inside a place, neighbouring places keep their FULL pin and short name (the client: small dots
  didn't read as destinations); a neighbour only shrinks to a dot where it would sit on a stop of the journey (`onStop`). Names keep clear of the arrival title.
- Marker styles: `MS` in map.js, `?map=now|a|b|c` (remembered per browser). The client chose **b, brand pins** (Dec 2026): it is the default.
  Map lettering: Arial by the client's pick (`?font=arial|inter|poppins|montserrat|nunito`, extra Google fonts load only when chosen); names are
  black on a LIGHT haze of the map's own cloud sprites (`ink=cloud`, the client's pick, default; drawn once at ~.6 alpha with a faint shadow and a
  soft white heart so names read: keep it subtle, the client said it must not look "on the face"). Other inks stay for comparison:
  `?ink=pill|pillw|black|white|blue`. Choices are remembered per browser under `ubl2-` keys. Place names outside a place (client's pick, Dec 2026): the SHORT name
  (`short` in places.js, e.g. Mizoram, Konark; the full name shows on tap) on a SMALL cloud (`labSm`); stop names inside a place keep full-size
  clouds. The client tried and rejected grouped numbered pins, names with leader lines, a strip of names and names-only-on-tap: don't bring them back. The client disliked the dark-blue cards, the black cards and the earlier white cards for names. a = round aqua badges with a white icon per `kind` (places.js: mountain, beach, festival, steppe, city, snow, forest, heritage; icons in
  `GLYPH`), names as text with a light halo, white stops with dark numbers; b = aqua teardrop pins, aqua pill labels, aqua stops; c = badge colour
  per kind (`KIND_COL`), deep-blue label cards, white stops ringed in the kind colour. Badges are small dots when far out or crowded by a
  neighbour and grow into badges as you zoom (`MK`, eased). The client said near-black stops vanish on Ladakh's dark mountains.
- Zoom smoothness rules (map.js): reuse canvases (`size()`, never set width/height per frame); the static layer draws at up to 2x while moving
  and full DPR when still; tiles and close-ups ease in (`easeIn`); labels keep their side and fade (`LAB`, `placeLabel(..., key)`), never hop;
  a place's clouds only part while flying in to it (`flyA`, `flyTo.place`), never while zooming by hand; focus needs the view near that
  place (zooming to Ladakh used to pass "through" Kyrgyzstan). Check with a k-sweep of screenshots (scratch `sweep.js`).
- Map labels are small dark-glass cards in the site's colours (near-black, thin aqua edge, off-white Fraunces name, aqua spaced-caps day line);
  the client disliked the earlier cream/white-grey cards. Wild-thing badges are dark circles with an aqua edge. (day only; the note is in the pop-up).
  The route is one solid aqua line with a white edge (no dashes) and a soft light travelling along it; stops are numbered markers in travel
  order (start & end aqua, stops near-black, side trips sea green, white ring); wild things are small cream badges with the animal and give way to labels.
  Inside a place the terrain keeps its warm colour (`VEIL` in map.js: light warm soft-light, slate edge vignette). The client called the earlier grey
  wash "dull, not premium": never grey out the terrain. Canvas draws at up to 3x DPR (iPhones). No birds over a place.
- Home list (below the map): one place fills the screen at a time (stack of sticky full-screen panels, the next slides over the last, like
  oneintheorangejacket.com). `pager` in app.js moves exactly one place per swipe / wheel gesture / arrow key inside the list; CSS scroll-snap was
  unreliable across browsers. No category chips (the client removed them). The client reported the list skipping places, so: a wheel gesture
  (events < 200 ms apart, a trackpad flick and its inertia) moves one place only, and one that began above the list only settles on its edge;
  a native fling from the map is caught on the list's edge the moment it crosses; panel height `--vh` is set from `innerHeight` by JS (100svh
  left the next place peeking in once the phone's address bar hid). Test with scratch `scrolltest2.js`-style 16 ms wheel streams.
- Android smoothness: in the list only the place on screen animates (`.cur`), fully covered places get `.buried` (not painted), no
  backdrop-filter inside `.reel`, scroll work is batched per frame. Keep it that way; Android stuttered and painted grey boxes before.
- Story banner: drifts by JS (`initTale`, ~40 px/s phone, 52 desktop), and the visitor can swipe/drag it, use ‹ ❚❚ ›; it waits 3 s after a touch.
  No hover-pause (phones fake hover on tap and never end it).
- Map layering (map.js render): relief layers with a soft land shadow, a small plane flying between places, birds, noise-generated clouds (cumulus + high wisps with parallax) with soft shadows, sun shimmer on the sea,
  warm light / haze / vignette, tilt-shift blur at top and bottom when zoomed into a place. Lakes are soft-edged, not outlined.
- Colour theme: **Black Lagoon** (client's pick from the dark options in docs/theme-*.jpg; they asked for black + aqua/sea green, "premium, not baby").
  Tokens in `:root` of styles.css: page `--paper` #0b0f10 (near-black), cards `--card` #151d1f / `--card2` #182224, near-black bands
  `--deep` #070a0b, one bright aqua `--accent` = `--label` #46cdbb for labels and everything you tap or book (text on it `--on-accent` #04201c),
  light aqua `--lightaccent` #9ce6da, off-white text `--ink` #eef3f0, overlays `--glass`. Use the tokens; don't add new hard-coded colours.
  Earlier themes (Pastel Postcard, then briefly Night Sea & Brass) are in git history.
  On the map the route, start/end markers and world dots are aqua (70,205,187), stops near-black, side trips sea green; map label cards stay cream so they read on terrain.
- Loading: a cute pastel hot air balloon (`#loader` at the top of index.html) on a night-sea sky floats slowly up, one after another, until map.js fires `mapready`
  (first world picture in), shown at least 1.2 s, then fades. The client liked the slow pace: keep it slow.
- Caching: firebase.json sends `no-cache` for html/js/css/json and `data/**` so phones always revalidate. Bump the `?v=` on script/style tags in
  index.html when shipping big changes (old copies were cached for an hour before this rule).
- Destination page on phones: the sheet never scrolls sideways (`.sheet{overflow-x:hidden}`, `.tgs>.tg{min-width:0}`); before this fix the
  Taste/Explore/Take away rows stretched the page to 1300 px and a swipe slid the whole page off-screen. The tab row fades out under the Map
  button (mask); the price bar (`.d-bar`) hides while "05 Unbucket it" is on screen; story cards never overlap (no negative margins).
  Re-check with the phone audit (each row swiped, page scrollLeft must stay 0) after any layout change.
- Laptop: painted clouds/birds (`.amb`) never sit on real photos (`.media~.amb`, they showed as hard white ovals on wide screens); list
  panels have a slate scrim from the bottom and left so names read on bright skies; the booking form is two columns on laptops (`.f` pairs).
  Check both 1440x900 and 1280x720 after layout changes.
- Home story chapters sit over a real destination photo (`t.photos[0]`) under the slate scrim, not a plain colour.
- Booking confirmation (client's pick, inspired by a split-flap board video): after a valid submit the form becomes a departure board
  (`flapBoard` in app.js): "Charting your journey…", the trip's stops flip into place row by row (dark tiles, cream letters, aqua arrows), then
  BOARDING and UNBUCKETING dates (light aqua letters), then STATUS "REQUESTED" in aqua; any journey lands in ~4 s; reduced motion shows it settled. Below: "Almost unbucketed, <name>" and
  way / when / travellers / total. Status says REQUESTED (preview) or DEPOSIT PAID / PAID (payment verified by the server), never CONFIRMED. Our own colours, not the amber-on-black original.
- Booking form: the visitor picks a Departure (fixed dates from the sheet); Boarding and Unbucketing dates are the departure's own, shown read-only.
  Booking closes two weeks before boarding. The server (functions/core.js) refuses any date that isn't the departure's start.
- Trip inclusions and booking terms (DRAFT from the client's docs "Unbucketlist – Booking, Cancellation, EMI & Privacy Policy" (31 Oct 2026)
  and the competitor scan; the client will edit them once the payment gateway is in): `public/inclusions.js` (COMMON per domestic/international +
  each trip's own included / not included / good to know) shows under 02 Dates & prices; a "Booking & cancellation" summary (deposit, balance,
  48 h cooling-off, swap, date change, if we cancel, slab table) sits under the form in 05; full pages `public/terms.html` and `public/privacy.html`
  (linked from the footer and the form). Business details (legal name, address, GSTIN, grievance officer, contacts) are still to come.
  The numbers in terms.html mirror pay-config.js: change both together.
- About / Contact / Trip delivery pages (`public/about.html`, `contact.html`, `delivery.html`, styled by `legal.css`, linked from the home footer and every
  policy page footer). ALL business details (legal name, entity, CIN, GSTIN, address, email, phone/WhatsApp, hours, grievance officer, founders) live in
  ONE file, `public/business.js`; `public/biz.js` fills `data-biz="key"` elements on every page and shows a dashed "to come" tag while a value is ''.
  About copy is a DRAFT from the client's GTM doc (positioning for 28–45 professionals, the Unbucketlist Promise, founder-hosted): the client must confirm
  the promise points. Never publish founders' names/photos until the client sends them. The contact form stores nothing: it opens WhatsApp (wa.me)
  or email with the message written, and stays disabled until a number/email is in business.js.
- First-visit map guide (`public/hint.js`): three options for the client to pick, preview with `?hint=a|b|c` (nothing shows without it until a pick
  becomes the default, once per browser): a = small welcome card with 3 steps, b = animated pinch / Ctrl+scroll gesture + glowing zoom buttons,
  c = "Psst… tap me to fly in" bubble on a pin while the map gently breathes (`window.mapZoomBy`). Any touch of the map, a scroll or a tap dismisses it.
- Unbucketed passport (`public/passport.js`, memory corner): after a trip, travellers open the passport (right-edge tab once below the map, "My passport"
  in the bucket-list panel, footer link, `/passport` or `#passport`), send their best photo + what they loved + why this photo + courier address, and
  get a printed photo magnet. Stamps are kept per browser (`ubl-stamps`). Data in Firestore (Spark plan, so no Cloud Storage): `memories/{id}`
  (+ photo as Bytes chunks in `parts/`, max 4 x 900 kB) and `magnets/{id}` (address, never readable from the site); rules in `firestore.rules`
  (tested in the emulator). The team approves a wall entry by setting `approved:true` in the console; the Unbucketed wall (above the footer)
  shows approved memories whose traveller ticked "wall", first name only. `?wall=demo` previews the wall with SAMPLE cards. Live only once
  `public/firebase-config.js` has the web app's apiKey/appId (empty = preview, sends nothing) and the rules are deployed
  (`firebase deploy --only firestore:rules`). Privacy row: privacy.html#passport.
- Payments (Razorpay) are built but OFF (`PAY.on:false` in `public/pay-config.js`); while off the booking form is a preview that sends/stores nothing.
  `pay-config.js` holds the switch AND the money rules from the policy doc (domestic = the Indian places listed in `domestic`; everything else incl. Nepal and Bhutan is international; Schengen list empty in FY28; deposit ₹10k/person or 25% min ₹25k/person, balance 30/60/90 days out, 2% TCS on international, GST when set, cancellation slabs; `PAY.quote(place, price, pax, start, today)`) and is read by both the site and the
  server, so never put prices or sums anywhere else. `public/pay.js` = Razorpay Checkout; server = `functions/` (Cloud Functions 2nd gen,
  asia-south1: createOrder, verifyPayment, razorpayWebhook; bookings in Firestore `bookings`; secrets RAZORPAY_KEY_ID / _KEY_SECRET /
  _WEBHOOK_SECRET; `npm test` in functions/). The server re-prices every booking from offers.js; never trust amounts from the browser.
  With payments on, the board says DEPOSIT PAID / PAID only after the server verified Razorpay's signature. Go-live steps: docs/payments.md.
  Deploying the site stays `--only hosting`; functions need the Blaze plan and are deployed separately once the client has Razorpay keys.
