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
- `public/app.js`: trips data (`TRIPS`, `CAL` = first-12-months calendar), globe, reels, story banners, itinerary drawer.
- `public/facts.js`: facts and pull-quotes per destination for the story banners.
- `public/media/`: Wikimedia Commons photos; `credits.json` is the source of truth, regenerate `photos.js` from it. Keep photo credits (licences require attribution).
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
- `public/offers.js`: 2-3 offerings per destination, shown on the destination page and in the booking form.
- Destination pages are a full-screen overlay routed by hash (`#ladakh`). They read in five numbered steps, most important first, with a sticky
  numbered nav: 01 Go (route schematic + day by day; each day carries small TASTE/EXPLORE/TAKE AWAY chips, tap to read), 02 Ways & prices
  (compact rows), 03 Taste · Explore · Take away (small cards that keep the one-line story: a swipeable row on phones, three columns on
  laptops; the client liked the explanations, not bare chips), 04 The story (banner), 05 Unbucket it (form). The client asked for
  small chips, not big cards: the itinerary is the most important thing on the page.
- Map labels are small editorial cards: spaced-caps day in sea green above a Fraunces name in slate (day only; the note is in the pop-up).
  The route is one solid aqua line with a white edge (no dashes) and a soft light travelling along it; stops are numbered markers in travel
  order (start & end aqua, stops near-black, side trips sea green, white ring); wild things are small cream badges with the animal and give way to labels.
  Inside a place the terrain keeps its warm colour (`VEIL` in map.js: light warm soft-light, slate edge vignette). The client called the earlier grey
  wash "dull, not premium": never grey out the terrain. Canvas draws at up to 3x DPR (iPhones). No birds over a place.
- Home list (below the map): one place fills the screen at a time (stack of sticky full-screen panels, the next slides over the last, like
  oneintheorangejacket.com). `pager` in app.js moves exactly one place per swipe / wheel step / arrow key inside the list; CSS scroll-snap was
  unreliable across browsers. No category chips (the client removed them).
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
- Booking form dates: the visitor picks a Boarding date (earliest two weeks out, default the 1st of the place's best month);
  the Unbucketing date (trip end) is worked out from the chosen way's days (boarding + days - 1) and shown read-only.
- Trip inclusions and booking terms (DRAFT from the client's docs "Unbucketlist – Booking, Cancellation, EMI & Privacy Policy" (31 Oct 2026)
  and the competitor scan; the client will edit them once the payment gateway is in): `public/inclusions.js` (COMMON per domestic/international +
  each trip's own included / not included / good to know) shows under 02 Ways & prices; a "Booking & cancellation" summary (deposit, balance,
  48 h cooling-off, swap, date change, if we cancel, slab table) sits under the form in 05; full pages `public/terms.html` and `public/privacy.html`
  (linked from the footer and the form). Business details (legal name, address, GSTIN, grievance officer, contacts) are still to come.
  The numbers in terms.html mirror pay-config.js: change both together.
- About / Contact / Trip delivery pages (`public/about.html`, `contact.html`, `delivery.html`, styled by `legal.css`, linked from the home footer and every
  policy page footer). ALL business details (legal name, entity, CIN, GSTIN, address, email, phone/WhatsApp, hours, grievance officer, founders) live in
  ONE file, `public/business.js`; `public/biz.js` fills `data-biz="key"` elements on every page and shows a dashed "to come" tag while a value is ''.
  About copy is a DRAFT from the client's GTM doc (positioning for 28–45 professionals, the Unbucketlist Promise, founder-hosted): the client must confirm
  the promise points. Never publish founders' names/photos until the client sends them. The contact form stores nothing: it opens WhatsApp (wa.me)
  or email with the message written, and stays disabled until a number/email is in business.js.
- Payments (Razorpay) are built but OFF (`PAY.on:false` in `public/pay-config.js`); while off the booking form is a preview that sends/stores nothing.
  `pay-config.js` holds the switch AND the money rules from the policy doc (domestic vs international + Schengen, deposit ₹10k/person or 25% min ₹25k/person, balance 30/60/90 days out, 2% TCS on international, GST when set, cancellation slabs; `PAY.quote(place, price, pax, start, today)`) and is read by both the site and the
  server, so never put prices or sums anywhere else. `public/pay.js` = Razorpay Checkout; server = `functions/` (Cloud Functions 2nd gen,
  asia-south1: createOrder, verifyPayment, razorpayWebhook; bookings in Firestore `bookings`; secrets RAZORPAY_KEY_ID / _KEY_SECRET /
  _WEBHOOK_SECRET; `npm test` in functions/). The server re-prices every booking from offers.js; never trust amounts from the browser.
  With payments on, the board says DEPOSIT PAID / PAID only after the server verified Razorpay's signature. Go-live steps: docs/payments.md.
  Deploying the site stays `--only hosting`; functions need the Blaze plan and are deployed separately once the client has Razorpay keys.
