/* Velocity Staging Site router */
(function () {
  window.__VSL_SITE_REPLICA__ = true;
  var REPLICA_PAGES = {
    home: { title: "Home", modulePath: "../Home/velocity-home-elementor.html" },
    about: { title: "About", modulePath: "../About : How it Works Page_files/velocity-about-how-it-works-elementor.html" },
    /* Booking journey trial, staging only. Book Now shows the staging module in
       "Book Now/staging/" (paths by group size, updated product cards). The page that
       gets pasted into the live site is unchanged and stays viewable at
       ?p=book-now-current. To go back, point "book-now" at the -elementor file again.
       Same for Dallas below. */
    "book-now": { title: "Book Now", modulePath: "../Book Now/staging/velocity-book-now-journey.html" },
    "book-now-current": { title: "Book Now (current live page)", modulePath: "../Book Now/velocity-book-now-elementor.html" },
    contact: { title: "Contact", modulePath: "../Contact/velocity-contact-elementor.html" },
    "corporate-events": { title: "Corporate Events", modulePath: "../Corporate Events/velocity-corporate-events-elementor.html" },
    "food-drink": { title: "Food & Drink", modulePath: "../Food & Drink/velocity-food-drink-elementor.html" },
    ignition: { title: "Ignition", modulePath: "../Ignition/velocity-ignition-elementor.html" },
    "menu-2025": { title: "Menu 2025", modulePath: "../Food & Drink/velocity-menu-2025.html" },
    membership: { title: "Membership", modulePath: "../Membership Page/velocity-membership-elementor.html" },
    "gift-cards": { title: "Gift Cards", modulePath: "../Gift Cards/velocity-gift-cards-elementor.html" },
    "holiday-parties": { title: "Holiday Parties", modulePath: "../Holiday Parties/velocity-holiday-parties-elementor.html" },
    lemans: { title: "3-Hour Le Mans Endurance", modulePath: "../Le Mans Endurance/velocity-le-mans-elementor.html" },
    halloween: { title: "Fast & Frightening Halloween Party", modulePath: "../Halloween/velocity-halloween-elementor.html" },
    spookeasy: { title: "Spookeasy Halloween Party (tickets)", modulePath: "../Halloween/velocity-spookeasy-elementor.html" },
    blackfriday: { title: "Black Friday 2026", modulePath: "../Black Friday/velocity-blackfriday-elementor.html" },
    nye: { title: "New Year's Eve Party + NYE 26 Grand Prix", modulePath: "../New Years Eve/velocity-nye-elementor.html" },
    "2026-racing-bonanza": { title: "2026 End of Year Racing Bonanza", modulePath: "../Racing Bonanza/velocity-racing-bonanza-elementor.html" },
    "race-with-velocity": { title: "Race With Velocity: 2027 Racer Support Program", modulePath: "../Race With Velocity/velocity-race-with-velocity-elementor.html" },
    /* Old address of the racer page, kept so earlier preview links still open it. */
    "race-with-velocity-2027": { title: "Race With Velocity: 2027 Racer Support Program", modulePath: "../Race With Velocity/velocity-race-with-velocity-elementor.html" },
    ambassadors: { title: "Velocity Ambassadors: 2027 Ambassador Program", modulePath: "../Ambassadors/velocity-ambassadors-elementor.html" },
    "parties-events": { title: "Group Events", modulePath: "../Parties & Events/velocity-parties-events-elementor.html" },
    "party-packs": { title: "Party Packs", modulePath: "../Party Packs/velocity-party-packs-elementor.html" },
    "semi-private": { title: "Semi-Private", modulePath: "../Semi-Private/velocity-semi-private-elementor.html" },
    "fathers-day": { title: "Father's Day Bundles", modulePath: "../Bundles Page/velocity-fathers-day-elementor.html" },
    "summer-special": { title: "Student Summer Special", modulePath: "../Summer Special/velocity-summer-special-elementor.html" },
    "laborday-banner": { title: "Labor Day Banner (home popup preview)", modulePath: "../Labor Day/laborday-promo-banner.html" },
    "roc-banner": { title: "Race of Champions Banner (home popup preview)", modulePath: "../Race of Champions/race-of-champions-promo-banner.html" },
    "league-banner": { title: "Dallas League Banner (home popup preview)", modulePath: "../Dallas/Leagues/league-promo-banner.html" },
    "halloween-banner": { title: "Halloween Banner (home popup preview)", modulePath: "../Halloween/halloween-promo-banner.html" },
    "nye-banner": { title: "New Year's Eve Banner (home popup preview)", modulePath: "../New Years Eve/nye-promo-banner.html" },
    "promotions": { title: "Promotions", modulePath: "../Promotions/velocity-promotions-elementor.html" },
    "buyout": { title: "Full Venue Buyout", modulePath: "../Buyout/velocity-buyout-elementor.html" },
    "dallas-home": { title: "Dallas Home", modulePath: "../Dallas/Home/velocity-home-elementor.html" },
    "dallas-book-now": { title: "Dallas Book Now", modulePath: "../Dallas/Book Now/staging/velocity-book-now-journey.html" },
    "dallas-book-now-current": { title: "Dallas Book Now (current live page)", modulePath: "../Dallas/Book Now/velocity-book-now-elementor.html" },
    "dallas-contact": { title: "Dallas Contact", modulePath: "../Dallas/Contact/velocity-contact-elementor.html" },
    "dallas-corporate-events": { title: "Dallas Corporate Events", modulePath: "../Dallas/Corporate Events/velocity-corporate-events-elementor.html" },
    "dallas-food-drink": { title: "Dallas Food & Drink", modulePath: "../Dallas/Food & Drink/velocity-food-drink-elementor.html" },
    "dallas-parties-events": { title: "Dallas Group Events", modulePath: "../Dallas/Parties & Events/velocity-parties-events-elementor.html" },
    "dallas-party-packs": { title: "Dallas Party Packs", modulePath: "../Dallas/Party Packs/velocity-party-packs-elementor.html" },
    "dallas-semi-private": { title: "Dallas Semi-Private", modulePath: "../Dallas/Semi-Private/velocity-semi-private-elementor.html" },
    "dallas-promotions": { title: "Dallas Promotions", modulePath: "../Dallas/Promotions/velocity-promotions-elementor.html" },
    "dallas-buyout": { title: "Dallas Buyout", modulePath: "../Dallas/Buyout/velocity-buyout-elementor.html" },
    "dallas-leagues": { title: "Dallas Leagues", modulePath: "../Dallas/Leagues/velocity-leagues-elementor.html" },
    "dallas-membership": { title: "Dallas Membership", modulePath: "../Dallas/Memberships/velocity-membership-elementor.html" }
  };

  var NAV_PATH_MAP = {
    "/": "index.html?p=home",
    "/about/": "index.html?p=about",
    "/about": "index.html?p=about",
    "/book-now/": "index.html?p=book-now",
    "/book-now": "index.html?p=book-now",
    "/contact/": "index.html?p=contact",
    "/contact": "index.html?p=contact",
    "/membership/": "index.html?p=membership",
    "/membership": "index.html?p=membership",
    "/gift-cards/": "index.html?p=gift-cards",
    "/gift-cards": "index.html?p=gift-cards",
    "/holiday-parties/": "index.html?p=holiday-parties",
    "/holiday-parties": "index.html?p=holiday-parties",
    "/million-laps/": "index.html?p=home",
    "/million-laps": "index.html?p=home",
    "/millionlaps/": "index.html?p=home",
    "/millionlaps": "index.html?p=home",
    "/lemans/": "index.html?p=lemans",
    "/lemans": "index.html?p=lemans",
    "/halloween/": "index.html?p=halloween",
    "/halloween": "index.html?p=halloween",
    "/halloween/spookeasy/": "index.html?p=spookeasy",
    "/halloween/spookeasy": "index.html?p=spookeasy",
    "/blackfriday/": "index.html?p=blackfriday",
    "/blackfriday": "index.html?p=blackfriday",
    "/nye/": "index.html?p=nye",
    "/nye": "index.html?p=nye",
    "/2026-racing-bonanza/": "index.html?p=2026-racing-bonanza",
    "/2026-racing-bonanza": "index.html?p=2026-racing-bonanza",
    "/race-with-velocity/": "index.html?p=race-with-velocity",
    "/race-with-velocity": "index.html?p=race-with-velocity",
    "/race-with-velocity-2027/": "index.html?p=race-with-velocity-2027",
    "/race-with-velocity-2027": "index.html?p=race-with-velocity-2027",
    "/ambassadors/": "index.html?p=ambassadors",
    "/ambassadors": "index.html?p=ambassadors",
    "/food-and-drink/": "index.html?p=food-drink",
    "/food-and-drink": "index.html?p=food-drink",
    "/ignition/": "index.html?p=ignition",
    "/ignition": "index.html?p=ignition",
    "/Food%20%26%20Drink/velocity-menu-2025.html": "index.html?p=menu-2025",
    "/Food & Drink/velocity-menu-2025.html": "index.html?p=menu-2025",
    "/group-events/": "index.html?p=parties-events",
    "/group-events": "index.html?p=parties-events",
    "/corporate-events/": "index.html?p=corporate-events",
    "/corporate-events": "index.html?p=corporate-events",
    "/party-packs/": "index.html?p=party-packs",
    "/party-packs": "index.html?p=party-packs",
    "/semi-private/": "index.html?p=semi-private",
    "/semi-private": "index.html?p=semi-private",
    "/fathers-day/": "index.html?p=fathers-day",
    "/fathers-day": "index.html?p=fathers-day",
    "/spring-bundles/": "index.html?p=fathers-day",
    "/spring-bundles": "index.html?p=fathers-day",
    "/summer-special/": "index.html?p=summer-special",
    "/summer-special": "index.html?p=summer-special",
    "/Summer Special/velocity-summer-special-elementor.html": "index.html?p=summer-special",
    "/VelocityStagingSite/Summer Special/velocity-summer-special-elementor.html": "index.html?p=summer-special",
    "/promotions/": "index.html?p=promotions",
    "/promotions": "index.html?p=promotions",
    "/Promotions/velocity-promotions-elementor.html": "index.html?p=promotions",
    "/VelocityStagingSite/Promotions/velocity-promotions-elementor.html": "index.html?p=promotions",
    "/buyout/": "index.html?p=buyout",
    "/buyout": "index.html?p=buyout",
    "/dallas/": "index.html?p=dallas-home",
    "/dallas": "index.html?p=dallas-home",
    "/dallas/book-now/": "index.html?p=dallas-book-now",
    "/dallas/book-now": "index.html?p=dallas-book-now",
    "/dallas/contact/": "index.html?p=dallas-contact",
    "/dallas/contact": "index.html?p=dallas-contact",
    "/dallas/corporate-events/": "index.html?p=dallas-corporate-events",
    "/dallas/corporate-events": "index.html?p=dallas-corporate-events",
    "/dallas/food-and-drink/": "index.html?p=dallas-food-drink",
    "/dallas/food-and-drink": "index.html?p=dallas-food-drink",
    "/dallas/group-events/": "index.html?p=dallas-parties-events",
    "/dallas/group-events": "index.html?p=dallas-parties-events",
    "/dallas/party-packs/": "index.html?p=dallas-party-packs",
    "/dallas/party-packs": "index.html?p=dallas-party-packs",
    "/dallas/semi-private/": "index.html?p=dallas-semi-private",
    "/dallas/semi-private": "index.html?p=dallas-semi-private",
    "/dallas/promotions/": "index.html?p=dallas-promotions",
    "/dallas/promotions": "index.html?p=dallas-promotions",
    "/dallas/buyout/": "index.html?p=dallas-buyout",
    "/dallas/buyout": "index.html?p=dallas-buyout",
    "/dallas/leagues/": "index.html?p=dallas-leagues",
    "/dallas/leagues": "index.html?p=dallas-leagues",
    "/dallas/membership/": "index.html?p=membership",
    "/dallas/membership": "index.html?p=membership",
    "/dallas/memberships/": "index.html?p=membership",
    "/dallas/memberships": "index.html?p=membership",
    /* Houston has no leagues page yet — route to the Dallas league until it exists */
    "/leagues/": "index.html?p=dallas-leagues",
    "/leagues": "index.html?p=dallas-leagues"
  };
  var EXTERNAL_LOCAL_MAP = {
    /* book.velocitysimlounge.com (Roverd) must keep real https URLs — the Book Now page
       sets modal iframe src from link href; rewriting to index.html?p=book-now loads the
       replica inside the iframe and breaks in-flow booking. */
    // Inquiry forms on Tripleseat: keep mapped to local Group Events for replica UX
    // "velocitysimracinglounge.tripleseat.com" intentionally omitted if staging differs
  };

  /* Velocity Bookings trial, staging only.
     On the Houston Book Now page the races and the party packs open the practice
     lounge of the new booking system instead of Roverd. Nothing booked there is
     real: test cards only, and no seat at a real lounge is held. The page module
     itself keeps its Roverd links, so what gets pasted into the live site is
     unchanged. Dallas has no practice lounge of its own and stays on Roverd.
     Group events (semi-private, corporate, full buyout) are asked for in the same
     window once the booking system says it takes those requests: see "Group
     events in the booking window" below.
     To go back to Roverd on staging, empty PRACTICE_BOOKING_PAGES. */
  var PRACTICE_BOOKING_BASE = "https://members.velocitysimlounge.com/reserve/test/";
  try {
    /* A developer's machine can point at a local booking app (the same setting the sign-in uses). */
    if (/^(localhost|127\.0\.0\.1)$/.test(window.location.hostname) && window.localStorage.getItem("vsl-members-base")) {
      PRACTICE_BOOKING_BASE = window.localStorage.getItem("vsl-members-base").replace(/\/+$/, "") + "/reserve/test/";
    }
  } catch (e) {}
  /* "book-now-current" is the comparison copy of the live page; it keeps the practice lounge too. */
  var PRACTICE_BOOKING_PAGES = { "book-now": true, "book-now-current": true };
  var PRACTICE_BOOKING_RACES = {
    "/book/grand-prix-approx-30-mins/1": "quick-race",
    "/book/double-race-approx-60-mins/2": "double-race",
    "/book/610-challenge/15": "610-challenge",
    "/book/monthly-hot-lap-challenge-30-mins/6": "leaderboard-challenge",
    "/book/2-seater-quick-race/22": "2-seater-quick-race",
    "/book/2-seater-double-race/23": "2-seater-double-race",
    /* Party packs: sold online in the practice lounge, with the pack's own questions. */
    "/book/racer-party-pack-5-rigs/19": "racer-party-pack-5-rigs",
    "/book/pro-party-pack-6-rigs/24": "pro-party-pack-6-rigs"
  };

  function practiceBookingHref(href) {
    if (typeof href !== "string" || href.indexOf("book.velocitysimlounge.com") === -1) return null;
    var parsed;
    try {
      parsed = new URL(href);
    } catch (e) {
      return null;
    }
    if (parsed.hostname !== "book.velocitysimlounge.com") return null;
    var race = PRACTICE_BOOKING_RACES[parsed.pathname.replace(/\/+$/, "")];
    return race ? PRACTICE_BOOKING_BASE + race : null;
  }

  /* Runs on the module before it is mounted, so the page's own script reads the
     practice links from data-cfg when it sets up its cards. */
  function applyPracticeBooking(scope, moduleKey) {
    if (!scope || !PRACTICE_BOOKING_PAGES[moduleKey]) return;
    scope.querySelectorAll("a[href]").forEach(function (a) {
      var practice = practiceBookingHref(a.getAttribute("href"));
      if (practice) a.setAttribute("href", practice);
    });
    scope.querySelectorAll("[data-cfg]").forEach(function (el) {
      var cfg;
      try {
        cfg = JSON.parse(el.getAttribute("data-cfg"));
      } catch (e) {
        return;
      }
      if (!cfg || !cfg.links) return;
      var changed = false;
      Object.keys(cfg.links).forEach(function (key) {
        var practice = practiceBookingHref(cfg.links[key]);
        if (!practice) return;
        cfg.links[key] = practice;
        changed = true;
      });
      if (changed) el.setAttribute("data-cfg", JSON.stringify(cfg));
    });
  }

  /* Group events in the booking window, staging only (the Velocity Bookings trial).
     A semi-private event, a corporate event and a full buyout are not bought online:
     the events team quotes them. On the Houston Book Now page their tiles open the
     booking system's request page in the booking window, where the customer says the
     day and the size of the group and the request is kept for the events team.

     The booking system is asked first. Its catalog lists the events team's request
     forms, and gives each a page of its own (request_url) only where it takes
     requests. Until it has answered, and for any tile it has no page for, the tile
     goes to its page on the website as before. So this switches itself on when the
     booking system has the request page, and needs no change here.

     The page module keeps its links, so what gets pasted into the live site is
     unchanged. */
  var PRACTICE_EVENTS = [
    { path: "/semi-private", label: /semi/i },
    { path: "/corporate-events", label: /corporate/i },
    { path: "/buyout", label: /buy\s*out/i }
  ];
  var practiceEventLinks = null;
  var practiceEventsAsked = false;

  function practiceEventsAsk() {
    if (practiceEventsAsked || typeof fetch !== "function") return;
    practiceEventsAsked = true;
    var catalog = PRACTICE_BOOKING_BASE.replace(/\/reserve\/([a-z0-9_-]+)\/$/, "/api/reserve/$1/catalog");
    if (catalog === PRACTICE_BOOKING_BASE) return;
    fetch(catalog, { credentials: "omit" })
      .then(function (res) {
        return res.ok ? res.json() : null;
      })
      .then(function (body) {
        var forms = body && body.lounge && body.lounge.groups && body.lounge.groups.inquiries;
        if (!Array.isArray(forms)) return;
        var links = {};
        PRACTICE_EVENTS.forEach(function (ev) {
          forms.forEach(function (form) {
            if (links[ev.path] || !form || typeof form.label !== "string" || !ev.label.test(form.label)) return;
            if (typeof form.request_url === "string" && isPracticeUrl(form.request_url)) links[ev.path] = form.request_url;
          });
        });
        practiceEventLinks = links;
        applyPracticeEvents();
      })
      .catch(function () {});
  }

  /* Marks the event tiles the booking system has a request page for. The link itself stays as it is. */
  function applyPracticeEvents() {
    if (!PRACTICE_BOOKING_PAGES[pageKey]) return;
    if (!practiceEventLinks) return practiceEventsAsk();
    document.querySelectorAll("a.vsl-bj-event[href]").forEach(function (a) {
      var path = "";
      try {
        path = new URL(a.getAttribute("href"), window.location.href).pathname.replace(/\/+$/, "");
      } catch (e) {}
      if (practiceEventLinks[path]) a.setAttribute("data-vsl-request", practiceEventLinks[path]);
    });
  }

  /* Opens a tile's request page in the Book Now page's own window, as the page does for its cards. */
  function practiceEventOpen(a) {
    var url = a.getAttribute("data-vsl-request");
    var modal = bookingWindow();
    var frame = bookingFrame();
    if (!modal || !frame || !isPracticeUrl(url)) return false;
    var title = modal.querySelector("#vsl-bn-modal-title");
    var loader = modal.querySelector("#vsl-bn-modal-loader");
    if (modal.parentNode !== document.body) document.body.appendChild(modal);
    if (title) title.textContent = (a.getAttribute("data-bj-item") || "Group event") + " \u2014 request a quote";
    if (loader) loader.removeAttribute("data-loaded");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    frame.onload = function () {
      if (loader) loader.setAttribute("data-loaded", "true");
    };
    frame.src = url;
    /* Closed, the tile that opened it has the focus again. */
    if (typeof MutationObserver === "function") {
      var watch = new MutationObserver(function () {
        if (modal.getAttribute("aria-hidden") !== "true") return;
        watch.disconnect();
        try {
          a.focus({ preventScroll: true });
        } catch (e) {}
      });
      watch.observe(modal, { attributes: true, attributeFilter: ["aria-hidden"] });
    }
    return true;
  }

  document.addEventListener(
    "click",
    function (evt) {
      if (evt.button !== 0 || evt.metaKey || evt.ctrlKey || evt.shiftKey || evt.altKey) return;
      var a = evt.target && evt.target.closest ? evt.target.closest("a[data-vsl-request]") : null;
      if (!a || !PRACTICE_BOOKING_PAGES[pageKey] || !practiceEventOpen(a)) return;
      evt.preventDefault();
      /* Stopped here, before the website's own link handling takes it to the event's page. */
      evt.stopPropagation();
    },
    true
  );

  /* The booking window, staging only (the Velocity Bookings trial).
     Whatever is booked from the Book Now page opens full screen, not in the small
     window: the page's own window, stretched to the whole screen. That goes for the
     races and party packs on the new booking system and for what is still on Roverd
     (Dallas), which keeps the window's title bar and its light background.

     One bar, not two, for the new booking system. The window has a title bar ("Quick Race — Houston" and the
     close button) and the booking page names the race again right below it. So the
     two agree on one: the booking page says hello, this window answers, the page
     shows a single bar of its own (the race, how long, from how much, and Close)
     and says so, and only then is the window's title bar hidden. Close on the page
     closes this window.

     The title bar is the customer's way out, so it is never hidden on a guess: it
     shows while a page loads and comes back unless the page that loaded says it has
     a bar. A booking page that does not know how to answer keeps the title bar.

     The browser's back and forward buttons work in the booking window too. This
     page keeps the history: opening a booking is one step in it, and each step of
     the booking (date, tickets, payment) is one more, which the booking page
     reports as the customer moves. Back goes to the step before, and from the
     first step it closes the window and leaves the website where it was. Forward
     opens it again. Closing the window any other way steps back out of all of it,
     so nothing of the booking is left behind in the history. A refresh with the
     window open opens it again, and the booking page picks up where it was.
     For that, the window's page is swapped in place rather than loaded as a new
     page, so the page inside adds nothing to the history by itself.

     A member stays signed in. A member who signs in on the booking page is
     remembered by this website the same way as one who used the sign-in button in
     the header: the booking page hands over the same kind of key (it only reads; see
     "Sign in" below), and the header shows them signed in. Whenever a booking is
     opened, the key is handed to the booking page, which gives the member their
     rate with no sign-in. "Not you? Sign out" on the booking page signs out here too.
     The key is only ever sent to the booking system's own address.

     Added here and not in the Book Now module, so what gets pasted into the live
     site is unchanged. */
  var BOOKING_TALK = "velocity-booking";
  var BOOKING_KEPT = "vsl-booking-open";
  var BOOKING_ANSWER_MS = 1200;
  var BOOKING_ORIGIN = "";
  try {
    BOOKING_ORIGIN = new URL(PRACTICE_BOOKING_BASE).origin;
  } catch (e) {}
  var BOOKING_CSS =
    "#vsl-bn-modal.vsl-bn-modal.vsl-bn-modal--full{padding:0}" +
    "#vsl-bn-modal.vsl-bn-modal--full .vsl-bn-modal__window{width:100%;max-width:none;height:100%;max-height:none;border-radius:0;box-shadow:none;animation-name:vsl-modal-fadeIn}" +
    "#vsl-bn-modal.vsl-bn-modal--full .vsl-bn-modal__header{min-height:64px;box-sizing:border-box}" +
    /* The new booking pages are navy: the window matches while they load, so nothing flashes white. */
    "#vsl-bn-modal.vsl-bn-modal--ours .vsl-bn-modal__window,#vsl-bn-modal.vsl-bn-modal--ours .vsl-bn-modal__body,#vsl-bn-modal.vsl-bn-modal--ours .vsl-bn-modal__loader{background:#0b1736}" +
    "#vsl-bn-modal.vsl-bn-modal--ours .vsl-bn-modal__header{background:#0b1736;border-bottom:1px solid rgba(255,255,255,.15)}" +
    "#vsl-bn-modal.vsl-bn-modal--ours .vsl-bn-modal__spinner{border-color:rgba(255,255,255,.16);border-top-color:#EE265F}" +
    /* The spinner stays until the page and the window have agreed on the bar, so nothing jumps in view. */
    "#vsl-bn-modal.vsl-bn-modal--wait .vsl-bn-modal__loader{opacity:1!important;pointer-events:auto!important}" +
    "#vsl-bn-modal.vsl-bn-modal--bar .vsl-bn-modal__header{display:none}";
  var bookingTimer = 0;
  /* What the window was last pointed at, and whether that is a booking of ours that is open now. */
  var bookingShown = "";
  var bookingOpen = false;
  /* Moves through the history that this script made itself: nothing to do when they land. */
  var bookingOwnMoves = 0;

  function bookingWindow() {
    return document.getElementById("vsl-bn-modal");
  }

  function bookingFrame() {
    return document.getElementById("vsl-bn-modal-iframe");
  }

  /* The window is showing a page of the new booking system (any of its pages, not only a race). */
  function isPracticeUrl(src) {
    return !!src && !!BOOKING_ORIGIN && src.indexOf(BOOKING_ORIGIN + "/reserve/") === 0;
  }

  function isPracticeBooking(frame) {
    return !!frame && isPracticeUrl(bookingShown);
  }

  function bookingSay(word, step) {
    var frame = bookingFrame();
    if (!frame || !frame.contentWindow || !BOOKING_ORIGIN) return;
    var message = { type: BOOKING_TALK, say: word };
    if (step) message.step = step;
    try {
      frame.contentWindow.postMessage(message, BOOKING_ORIGIN);
    } catch (e) {}
  }

  /* Tells the booking page who this website remembers (see bookingMember), if anyone. */
  function bookingSayMember() {
    var frame = bookingFrame();
    /* (The header may not have read it yet.) */
    if (!account.key) accountRead();
    if (!account.key || !frame || !frame.contentWindow || !BOOKING_ORIGIN || !isPracticeBooking(frame)) return;
    try {
      frame.contentWindow.postMessage({ type: BOOKING_TALK, say: "member", key: account.key }, BOOKING_ORIGIN);
    } catch (e) {}
  }

  /* The booking page's word on who is booking: a member signed in there (their key, to keep), or signed out (null). */
  function bookingMember(data) {
    if (data.key === null) {
      if (account.key) accountSignOut();
      return;
    }
    if (typeof data.key !== "string" || !/^[A-Za-z0-9_-]{32}$/.test(data.key) || data.key === account.key) return;
    var old = account.key;
    account.key = data.key;
    account.name = typeof data.name === "string" && data.name ? data.name.slice(0, 40) : null;
    account.me = null;
    account.loadedAt = 0;
    account.loading = false;
    account.sentTo = null;
    account.fresh = false;
    accountSave();
    accountRender();
    accountLoad();
    /* Whoever was signed in here before is signed out: their key stops working. */
    if (old) fetch(ACCOUNT_BASE + "/api/my-bookings/me", { method: "DELETE", headers: { Authorization: "Bearer " + old }, keepalive: true }).catch(function () {});
  }

  /* The place in the history is a step of an open booking (1, 2 or 3), or it is not (0). */
  function bookingStep(state) {
    return state && state.vslBooking ? state.step || 1 : 0;
  }

  function bookingPush(step) {
    try {
      history.pushState({ p: (history.state && history.state.p) || pageKey, vslBooking: true, step: step }, "");
    } catch (e) {}
  }

  /* Our own move back through the history. */
  function bookingBack(by) {
    if (by <= 0) return;
    bookingOwnMoves++;
    try {
      history.go(-by);
    } catch (e) {
      bookingOwnMoves--;
    }
  }

  function bookingKept() {
    try {
      var kept = JSON.parse(window.sessionStorage.getItem(BOOKING_KEPT) || "null");
      return kept && isPracticeUrl(kept.url) ? kept : null;
    } catch (e) {
      return null;
    }
  }

  /* A booking of ours was opened in the window: it becomes a step in the history. */
  function bookingStarted(url) {
    bookingOpen = true;
    if (!bookingStep(history.state)) bookingPush(1);
    try {
      window.sessionStorage.setItem(BOOKING_KEPT, JSON.stringify({ url: url }));
    } catch (e) {}
  }

  /* The window was closed (its button, Escape, or the booking page's own Close): step back out of the booking. */
  function bookingEnded() {
    if (!bookingOpen) return;
    bookingOpen = false;
    /* (Which booking it was stays noted, so Forward can open it again.) */
    bookingBack(bookingStep(history.state));
  }

  /* The booking page moved to a step: the history follows it. */
  function bookingMoved(step) {
    if (!bookingOpen || !(step === 1 || step === 2 || step === 3)) return;
    var at = bookingStep(history.state);
    if (!at) return;
    for (var k = at + 1; k <= step; k++) bookingPush(k);
    if (step < at) bookingBack(at - step);
  }

  function bookingShut() {
    var modal = bookingWindow();
    var close = modal && modal.querySelector(".vsl-bn-modal__close");
    if (close) close.click();
  }

  /* Opens the booking the history (or a refresh) says is open, by pressing its card on the page.
     The page may still be loading, so it looks for the card for a few seconds. */
  function bookingReopen() {
    var kept = bookingKept();
    var tries = 0;
    function giveUp() {
      bookingBack(bookingStep(history.state));
    }
    if (!kept) return giveUp();
    (function look() {
      if (bookingOpen || !bookingStep(history.state)) return;
      var card = null;
      /* (The Book Now module marks its cards as it takes charge of them: before that, a press would do nothing.) */
      document.querySelectorAll('a.vsl-bn-card[href][data-elementor-open-lightbox="no"], a[data-vsl-request]').forEach(function (a) {
        if (!card && (a.getAttribute("data-vsl-request") || a.getAttribute("href")) === kept.url) card = a;
      });
      if (card) card.click();
      if (bookingOpen) return;
      if (++tries > 40) return giveUp();
      window.setTimeout(look, 200);
    })();
  }

  /* The window's page is set by the Book Now module ("iframe.src = ..."). The page is swapped in place
     instead, so opening and closing the window are not steps in the history by themselves. */
  function bookingPoint(frame, url, set) {
    bookingShown = url;
    var ours = isPracticeUrl(url);
    var swapped = false;
    if (frame.contentWindow) {
      try {
        frame.contentWindow.location.replace(url);
        swapped = true;
      } catch (e) {}
    }
    if (swapped) bookingOpened(frame);
    else set.call(frame, url);
    if (ours) bookingStarted(url);
    else bookingEnded();
  }

  /* The page has a bar of its own (true), or the window keeps its title bar (false). */
  function bookingSettle(pageHasBar) {
    window.clearTimeout(bookingTimer);
    bookingTimer = 0;
    var modal = bookingWindow();
    if (!modal) return;
    var header = modal.querySelector(".vsl-bn-modal__header");
    var focusWasInTitleBar = pageHasBar && header && header.contains(document.activeElement);
    modal.classList.toggle("vsl-bn-modal--bar", pageHasBar);
    modal.classList.remove("vsl-bn-modal--wait");
    if (focusWasInTitleBar) {
      try {
        bookingFrame().focus();
      } catch (e) {}
    }
  }

  /* The window was pointed at a page: opened on a race, or emptied when it closed. */
  function bookingOpened(frame) {
    var modal = bookingWindow();
    if (!modal) return;
    var src = bookingShown;
    var ours = isPracticeBooking(frame);
    window.clearTimeout(bookingTimer);
    bookingTimer = 0;
    modal.classList.toggle("vsl-bn-modal--full", src !== "" && src !== "about:blank");
    modal.classList.toggle("vsl-bn-modal--ours", ours);
    modal.classList.toggle("vsl-bn-modal--wait", ours);
    modal.classList.remove("vsl-bn-modal--bar");
  }

  /* A page finished loading in the window. Ask it; with no answer the title bar is back. */
  function bookingLoaded(frame) {
    if (!isPracticeBooking(frame)) return;
    window.clearTimeout(bookingTimer);
    bookingTimer = window.setTimeout(function () {
      bookingSettle(false);
    }, BOOKING_ANSWER_MS);
    bookingSay("host");
    bookingSayMember();
  }

  (function setUpBookingWindow() {
    if (!BOOKING_ORIGIN || typeof MutationObserver !== "function") return;
    var style = document.createElement("style");
    style.setAttribute("data-vsl-booking-window", "");
    style.textContent = BOOKING_CSS;
    document.head.appendChild(style);

    /* Where the window is pointed goes through here first (see bookingPoint). */
    var srcProp = null;
    try {
      srcProp = Object.getOwnPropertyDescriptor(HTMLIFrameElement.prototype, "src");
    } catch (e) {}
    var pointed = !!(srcProp && srcProp.get && srcProp.set && srcProp.configurable);
    if (pointed) {
      Object.defineProperty(HTMLIFrameElement.prototype, "src", {
        configurable: true,
        enumerable: srcProp.enumerable,
        get: function () {
          return srcProp.get.call(this);
        },
        set: function (value) {
          if (this.id !== "vsl-bn-modal-iframe") return srcProp.set.call(this, value);
          bookingPoint(this, String(value), srcProp.set);
        }
      });
    }

    new MutationObserver(function (records) {
      records.forEach(function (record) {
        if (!record.target || record.target.id !== "vsl-bn-modal-iframe") return;
        /* A browser that would not let the page be swapped in place: the window still works, without the history. */
        if (!pointed) bookingShown = record.target.getAttribute("src") || "";
        bookingOpened(record.target);
      });
    }).observe(document.documentElement, { subtree: true, attributes: true, attributeFilter: ["src"] });

    /* Back and forward. Set up before the website's own, so a move inside a booking is not taken for a
       move to another page of the website. */
    window.addEventListener("popstate", function (evt) {
      var step = bookingStep(evt.state);
      if (bookingOwnMoves > 0) {
        bookingOwnMoves--;
        evt.stopImmediatePropagation();
        /* Closed, and still on a step of the booking (the page inside had added to the history): keep going. */
        if (!bookingOpen && step) bookingBack(1);
        return;
      }
      if (bookingOpen) {
        evt.stopImmediatePropagation();
        if (step) bookingSay("step", step);
        else bookingShut();
        return;
      }
      if (step && evt.state.p === pageKey) {
        evt.stopImmediatePropagation();
        bookingReopen();
      }
    });

    /* "load" does not bubble, but it can be caught on the way down. */
    document.addEventListener(
      "load",
      function (e) {
        if (e.target && e.target.id === "vsl-bn-modal-iframe") bookingLoaded(e.target);
      },
      true
    );

    window.addEventListener("message", function (e) {
      var frame = bookingFrame();
      if (!frame || e.source !== frame.contentWindow || e.origin !== BOOKING_ORIGIN) return;
      if (!e.data || e.data.type !== BOOKING_TALK || !isPracticeBooking(frame)) return;
      if (e.data.say === "hello") {
        bookingSay("host");
        bookingSayMember();
      } else if (e.data.say === "member") bookingMember(e.data);
      else if (e.data.say === "bar") bookingSettle(true);
      else if (e.data.say === "nobar") bookingSettle(false);
      else if (e.data.say === "step") bookingMoved(e.data.step);
      else if (e.data.say === "close") bookingShut();
    });
  })();

  /* Sign in, staging only (the Velocity Bookings trial).
     A small account button in the header. Signed out, it asks for an email and the
     Velocity API emails a sign-in link: no password. Opening the link comes back to
     this page with a key after the # in the address. The key is kept on this browser
     and only reads: first name, membership level and bookings (no card or contact
     details). Signed in, the panel shows what is coming up, with the group page and
     calendar, and "Book again" for what was booked before. Members sign in the same
     way, and the link signs them in to their member account on the members site too.
     Added here and not in velocity-navbar.html, so what gets pasted into the live
     site is unchanged. */
  var ACCOUNT_BASE = "https://members.velocitysimlounge.com";
  var ACCOUNT_STORE = "vsl-signin";
  try {
    /* A developer's machine can point at a local members app. */
    if (/^(localhost|127\.0\.0\.1)$/.test(window.location.hostname) && window.localStorage.getItem("vsl-members-base")) {
      ACCOUNT_BASE = window.localStorage.getItem("vsl-members-base");
    }
  } catch (e) {}
  var ACCOUNT_CSS =
    ".vsl-acct{position:relative;flex:0 0 auto;display:flex;align-items:stretch;font-family:var(--font-body,'Archivo Narrow',sans-serif)}" +
    ".vsl-acct--open{z-index:calc(var(--z-overlay,10000) + 1)}" +
    ".vsl-acct__btn{appearance:none;-webkit-appearance:none;display:inline-flex;align-items:center;gap:8px;min-height:calc(44px * var(--vsl-ui-scale,1));padding:0 calc(12px * var(--vsl-ui-scale,1));border:1px solid rgba(234,234,234,.14);border-radius:calc(8px * var(--vsl-ui-scale,1));background:rgba(41,56,147,.35);color:#fff;cursor:pointer;font-family:var(--font-head,'Khand',sans-serif);font-size:calc(14px * var(--vsl-ui-scale,1));font-weight:700;font-style:italic;letter-spacing:.08em;text-transform:uppercase;line-height:1;white-space:nowrap;transition:background .2s ease,border-color .2s ease}" +
    ".vsl-acct__btn:hover,.vsl-acct--open .vsl-acct__btn{background:rgba(41,56,147,.55);border-color:rgba(234,234,234,.26)}" +
    ".vsl-acct__btn:focus-visible{outline:2px solid var(--yellow,#fdc70c);outline-offset:2px}" +
    ".vsl-acct__btn svg{width:18px;height:18px;flex:0 0 auto;stroke:var(--yellow,#fdc70c);fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}" +
    ".vsl-acct__avatar{display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;border-radius:50%;background:var(--magenta,#ee265f);color:#fff;font-style:normal;font-size:14px;letter-spacing:0;box-shadow:0 0 0 2px rgba(255,255,255,.18)}" +
    ".vsl-acct__name{max-width:9ch;overflow:hidden;text-overflow:ellipsis}" +
    ".vsl-acct__panel{position:absolute;top:calc(100% + 8px);right:0;width:min(380px,calc(100vw - 24px));max-height:min(620px,calc(100vh - 120px));overflow:auto;overscroll-behavior:contain;background:var(--navy-deep,#191840);border:1px solid rgba(104,124,238,.3);border-radius:12px;box-shadow:0 18px 44px rgba(0,0,0,.45),0 2px 8px rgba(0,0,0,.2);color:#fff;text-align:left;opacity:0;visibility:hidden;transform:translateY(-6px);transition:opacity .2s ease,transform .2s ease,visibility .2s ease}" +
    ".vsl-acct--open .vsl-acct__panel{opacity:1;visibility:visible;transform:none}" +
    ".vsl-acct__pad{padding:18px}" +
    ".vsl-acct__title{margin:0 0 6px;font-family:var(--font-head,'Khand',sans-serif);font-size:24px;font-weight:700;font-style:italic;letter-spacing:.04em;text-transform:uppercase;line-height:1.1}" +
    ".vsl-acct__text{margin:0 0 14px;font-size:15px;line-height:1.45;color:rgba(234,234,234,.82)}" +
    ".vsl-acct__text b{color:#fff}" +
    ".vsl-acct__form label{display:block;margin:0 0 6px;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:rgba(234,234,234,.75)}" +
    ".vsl-acct__form input{display:block;width:100%;box-sizing:border-box;height:46px;margin:0 0 10px;padding:0 14px;border:1px solid rgba(255,255,255,.28);border-radius:8px;background:rgba(8,12,34,.6);color:#fff;font:inherit;font-size:16px}" +
    ".vsl-acct__form input::placeholder{color:rgba(255,255,255,.4)}" +
    ".vsl-acct__form input:focus{outline:2px solid var(--yellow,#fdc70c);outline-offset:1px}" +
    ".vsl-acct__send{appearance:none;display:block;width:100%;height:46px;border:0;border-radius:8px;background:var(--magenta,#ee265f);color:#fff;cursor:pointer;font-family:var(--font-head,'Khand',sans-serif);font-size:17px;font-weight:700;font-style:italic;letter-spacing:.08em;text-transform:uppercase}" +
    ".vsl-acct__send:hover{filter:brightness(1.1)}" +
    ".vsl-acct__send[disabled]{opacity:.6;cursor:default}" +
    ".vsl-acct__note{margin:10px 0 0;font-size:13.5px;line-height:1.4;color:rgba(234,234,234,.7)}" +
    ".vsl-acct__note[data-tone='bad']{color:#ff9aa0}" +
    ".vsl-acct__link{appearance:none;border:0;background:none;padding:0;color:#fff;font:inherit;font-size:14px;text-decoration:underline;text-underline-offset:3px;cursor:pointer}" +
    ".vsl-acct__link:hover{color:var(--yellow,#fdc70c)}" +
    ".vsl-acct__head{padding:16px 18px 14px;border-bottom:1px solid rgba(234,234,234,.1);background:linear-gradient(135deg,rgba(41,56,147,.5),rgba(41,56,147,.12))}" +
    ".vsl-acct__hello{font-family:var(--font-head,'Khand',sans-serif);font-size:24px;font-weight:700;font-style:italic;letter-spacing:.04em;text-transform:uppercase;line-height:1.1}" +
    ".vsl-acct__sub{margin-top:4px;font-size:14px;color:rgba(234,234,234,.78)}" +
    ".vsl-acct__member{display:inline-flex;align-items:center;gap:6px;margin-top:8px;padding:4px 10px;border-radius:999px;background:rgba(253,199,12,.14);border:1px solid rgba(253,199,12,.45);color:var(--yellow,#fdc70c);font-size:12.5px;font-weight:700;letter-spacing:.06em;text-transform:uppercase}" +
    ".vsl-acct__member i{font-style:normal;font-weight:600;color:rgba(255,255,255,.85);text-transform:none;letter-spacing:0}" +
    ".vsl-acct__sec{padding:14px 18px 4px}" +
    ".vsl-acct__sec h4{margin:0 0 8px;font-family:var(--font-body,'Archivo Narrow',sans-serif);font-size:12px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:rgba(234,234,234,.6)}" +
    ".vsl-acct__bk{margin:0 0 10px;padding:12px;border:1px solid rgba(234,234,234,.12);border-radius:10px;background:rgba(255,255,255,.04)}" +
    ".vsl-acct__bk[data-off='1']{opacity:.6}" +
    ".vsl-acct__bk-top{display:flex;align-items:center;justify-content:space-between;gap:10px}" +
    ".vsl-acct__bk-top strong{font-family:var(--font-head,'Khand',sans-serif);font-size:19px;font-weight:700;font-style:italic;letter-spacing:.04em;text-transform:uppercase;line-height:1.1}" +
    ".vsl-acct__chip{flex:0 0 auto;padding:3px 8px;border-radius:999px;background:rgba(61,220,151,.14);border:1px solid rgba(61,220,151,.4);color:#3ddc97;font-size:11.5px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;white-space:nowrap}" +
    ".vsl-acct__chip[data-tone='off']{background:rgba(255,154,160,.1);border-color:rgba(255,154,160,.4);color:#ff9aa0}" +
    ".vsl-acct__bk-when{margin-top:4px;font-size:14.5px;line-height:1.35;color:rgba(234,234,234,.85)}" +
    ".vsl-acct__bk-acts{display:flex;gap:8px;margin-top:10px}" +
    ".vsl-acct__act{flex:1 1 0;display:inline-flex;align-items:center;justify-content:center;min-height:36px;padding:0 10px;border:1px solid rgba(234,234,234,.2);border-radius:7px;background:rgba(255,255,255,.05);color:#fff;font-family:var(--font-head,'Khand',sans-serif);font-size:13.5px;font-weight:700;font-style:italic;letter-spacing:.06em;text-transform:uppercase;text-decoration:none;white-space:nowrap}" +
    ".vsl-acct__act:hover{background:rgba(41,56,147,.5);border-color:rgba(234,234,234,.34);color:#fff}" +
    ".vsl-acct__act--go{border-color:transparent;background:var(--magenta,#ee265f)}" +
    ".vsl-acct__act--go:hover{background:var(--magenta,#ee265f);filter:brightness(1.1)}" +
    ".vsl-acct__again{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:0 0 8px;padding:10px 12px;border:1px solid rgba(234,234,234,.12);border-radius:10px;background:rgba(255,255,255,.04)}" +
    ".vsl-acct__again div{min-width:0}" +
    ".vsl-acct__again strong{display:block;font-size:15.5px;font-weight:700;line-height:1.25}" +
    ".vsl-acct__again span{display:block;font-size:13px;color:rgba(234,234,234,.65)}" +
    ".vsl-acct__again .vsl-acct__act{flex:0 0 auto}" +
    ".vsl-acct__empty{margin:0 0 12px;font-size:14.5px;line-height:1.45;color:rgba(234,234,234,.78)}" +
    ".vsl-acct__foot{display:flex;flex-wrap:wrap;align-items:center;gap:6px 16px;margin-top:8px;padding:12px 18px 14px;border-top:1px solid rgba(234,234,234,.1)}" +
    ".vsl-acct__foot a{color:#fff;font-size:14px;text-decoration:underline;text-underline-offset:3px}" +
    ".vsl-acct__foot a:hover{color:var(--yellow,#fdc70c)}" +
    ".vsl-acct__foot .vsl-acct__link{margin-left:auto;color:rgba(234,234,234,.7)}" +
    /* The header is tight: the name only shows where there is room for it. */
    "@media (max-width:1759px){.vsl-acct__btn .vsl-acct__name{display:none}.vsl-acct__btn{padding:0 calc(11px * var(--vsl-ui-scale,1))}}" +
    /* ...and on laptop-width screens the menu links sit a little closer together, which pays for the
       button's width, so Book Now is no further right than it was without it. */
    "@media (min-width:1025px) and (max-width:1759px){.vsl-navbar .vsl-navbar__menu .vsl-navbar__link{padding-left:calc(11px * var(--vsl-ui-scale,1));padding-right:calc(11px * var(--vsl-ui-scale,1))}.vsl-navbar .vsl-navbar__menu .vsl-navbar__link.vsl-navbar__race-trigger{padding-left:calc(16px * var(--vsl-ui-scale,1));padding-right:calc(16px * var(--vsl-ui-scale,1))}}" +
    "@media (max-width:1024px){.vsl-acct{margin-left:8px;align-items:center}.vsl-acct__btn{min-height:44px;padding:0 11px;border-radius:8px}.vsl-acct__panel{position:fixed;top:var(--vsl-acct-top,70px);left:12px;right:12px;width:auto;max-height:calc(100vh - var(--vsl-acct-top,70px) - var(--vsl-acct-gap,16px))}}" +
    /* On a phone the button shares one row with the logo and the location pill. The pill keeps
       one fixed width (its widest lounge and day), and that width was worked out for a row
       without this button, so it could slide left over the logo. Here it is never wider than
       the room it has (text that still does not fit ends in "…"), and on a narrow phone the
       row is packed a little tighter so the day's hours fit in full. The panel that opens
       under the pill hangs from the pill's right edge, so it is kept on the screen too. */
    "@media (max-width:1024px){.vsl-navbar .vsl-navbar__actions .vsl-navbar__loc-pill{max-width:100%}.vsl-navbar .vsl-navbar__actions .vsl-navbar__loc-pill[data-vsl-size-locked]{width:min(var(--vsl-loc-pill-w),100%)!important;min-width:0!important;max-width:100%!important;flex-shrink:1}}" +
    "@media (max-width:480px){.vsl-acct{margin-left:0}.vsl-navbar .vsl-navbar__actions .vsl-navbar__loc-panel{width:min(300px,calc(100vw - 76px))}.vsl-navbar .vsl-navbar__actions .vsl-navbar__loc-pill{padding-left:8px;padding-right:8px;gap:6px}.vsl-navbar .vsl-navbar__actions .vsl-navbar__loc-pill-body{gap:8px}}" +
    "@media (max-width:380px){.vsl-navbar .vsl-navbar__actions .vsl-navbar__loc-pill{padding-left:6px;padding-right:6px;gap:5px}.vsl-navbar .vsl-navbar__actions .vsl-navbar__loc-pill-body{gap:6px}.vsl-navbar .vsl-navbar__actions .vsl-navbar__loc-pill-city{letter-spacing:.06em}.vsl-navbar .vsl-navbar__actions .vsl-navbar__loc-pill-hours{letter-spacing:.02em}}" +
    "@media (prefers-reduced-motion:reduce){.vsl-acct__panel,.vsl-acct__btn{transition:none}}";

  var account = { key: null, name: null, me: null, loadedAt: 0, loading: false, failed: false, sentTo: null, fresh: false, el: null };

  function accountEsc(text) {
    return String(text == null ? "" : text).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function accountRead() {
    try {
      var saved = JSON.parse(window.localStorage.getItem(ACCOUNT_STORE) || "null");
      if (saved && /^[A-Za-z0-9_-]{32}$/.test(saved.key)) {
        account.key = saved.key;
        account.name = typeof saved.name === "string" ? saved.name : null;
        return;
      }
    } catch (e) {}
    account.key = null;
    account.name = null;
  }

  function accountSave() {
    try {
      if (account.key) window.localStorage.setItem(ACCOUNT_STORE, JSON.stringify({ key: account.key, name: account.name }));
      else window.localStorage.removeItem(ACCOUNT_STORE);
    } catch (e) {}
  }

  /* Back from the emailed link: the key is after the # and is taken out of the address at once. */
  function accountTakeKey() {
    var found = /(?:^#|&)vb-signin=([A-Za-z0-9_-]{32})(?:&|$)/.exec(window.location.hash || "");
    if (!found) return false;
    account.key = found[1];
    account.name = null;
    account.me = null;
    account.fresh = true;
    accountSave();
    try {
      window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
    } catch (e) {}
    return true;
  }

  function accountWhen(b) {
    try {
      var at = new Date(b.starts_at);
      var day = new Intl.DateTimeFormat("en-US", { timeZone: b.timezone, weekday: "short", month: "short", day: "numeric" }).format(at);
      var time = new Intl.DateTimeFormat("en-US", { timeZone: b.timezone, hour: "numeric", minute: "2-digit" }).format(at);
      return { day: day, time: time };
    } catch (e) {
      return { day: "", time: "" };
    }
  }

  function accountDrivers(n) {
    return n === 1 ? "1 driver" : n + " drivers";
  }

  function accountButtonHtml() {
    if (account.key) {
      var name = (account.me && account.me.first_name) || account.name || "";
      var initial = name ? name.charAt(0).toUpperCase() : "";
      return (
        '<span class="vsl-acct__avatar" aria-hidden="true">' +
        (initial ? accountEsc(initial) : '<svg viewBox="0 0 24 24" style="stroke:#fff;width:15px;height:15px"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/></svg>') +
        "</span>" +
        '<span class="vsl-acct__name">' + accountEsc(name || "Account") + "</span>"
      );
    }
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/></svg><span class="vsl-acct__name">Sign in</span>';
  }

  function accountSignedOutHtml() {
    if (account.sentTo) {
      return (
        '<div class="vsl-acct__pad">' +
        '<p class="vsl-acct__title">Check your email</p>' +
        '<p class="vsl-acct__text">If <b>' + accountEsc(account.sentTo) + "</b> has booked with us or is a member, a sign-in link is on its way. Open it on this device and you will land back here, signed in.</p>" +
        '<p class="vsl-acct__text">It can take a minute, and it sometimes lands in spam. New here? Just book: your booking will be waiting here next time.</p>' +
        '<button type="button" class="vsl-acct__link" data-acct="retry">Use a different email</button>' +
        "</div>"
      );
    }
    return (
      '<form class="vsl-acct__form vsl-acct__pad" novalidate>' +
      '<p class="vsl-acct__title">Sign in</p>' +
      '<p class="vsl-acct__text">See what you have booked, open your group page and book the same again in a few taps. Members, use your member email.</p>' +
      '<label for="vsl-acct-email">Email</label>' +
      '<input id="vsl-acct-email" type="email" inputmode="email" autocomplete="email" maxlength="254" placeholder="you@example.com" required>' +
      '<button type="submit" class="vsl-acct__send">Email me a sign-in link</button>' +
      '<p class="vsl-acct__note" role="status" aria-live="polite">No password. We email you a link that signs you in.</p>' +
      "</form>"
    );
  }

  function accountBookingHtml(b, index) {
    var when = accountWhen(b);
    var chip = b.cancelled ? '<span class="vsl-acct__chip" data-tone="off">Cancelled</span>' : b.when ? '<span class="vsl-acct__chip">' + accountEsc(b.when) + "</span>" : "";
    var acts =
      !b.cancelled && (b.group_url || b.calendar_url)
        ? '<div class="vsl-acct__bk-acts">' +
          (b.group_url ? '<a class="vsl-acct__act' + (index === 0 ? " vsl-acct__act--go" : "") + '" href="' + accountEsc(b.group_url) + '" title="Your drivers, their waivers, and the track and car">Group page</a>' : "") +
          (b.calendar_url ? '<a class="vsl-acct__act" href="' + accountEsc(b.calendar_url) + '">Add to calendar</a>' : "") +
          "</div>"
        : "";
    return (
      '<div class="vsl-acct__bk"' + (b.cancelled ? ' data-off="1"' : "") + ">" +
      '<div class="vsl-acct__bk-top"><strong>' + accountEsc(b.activity) + "</strong>" + chip + "</div>" +
      '<div class="vsl-acct__bk-when">' + accountEsc(when.day) + " at " + accountEsc(when.time) + " · " + accountEsc(accountDrivers(b.drivers)) + " · " + accountEsc(b.lounge) + "</div>" +
      acts +
      "</div>"
    );
  }

  /* What can be booked again: the latest of each race-and-tickets combination, most recent first. */
  function accountAgainList(me) {
    var seen = {};
    var out = [];
    var all = (me.past || []).concat(me.upcoming || []);
    all.forEach(function (b) {
      if (!b.again || b.cancelled || out.length >= 3) return;
      var sig = b.again.url + "|" + b.again.tickets.map(function (t) { return t.option_id + ":" + t.quantity; }).join(",");
      if (seen[sig]) return;
      seen[sig] = true;
      out.push(b);
    });
    return out;
  }

  function accountSignedInHtml() {
    var me = account.me;
    var name = (me && me.first_name) || account.name;
    var head =
      '<div class="vsl-acct__head">' +
      '<div class="vsl-acct__hello">' + (name ? "Hi, " + accountEsc(name) : "You are signed in") + "</div>" +
      (account.fresh ? '<div class="vsl-acct__sub">You are signed in on this browser.</div>' : "") +
      (me && me.member
        ? '<div class="vsl-acct__member">' + accountEsc(me.member.tier) + " member" + (me.member.discount_pct > 0 ? " <i>" + accountEsc(me.member.discount_pct) + "% off your own ticket</i>" : "") + "</div>"
        : "") +
      "</div>";
    if (!me) {
      return (
        head +
        '<div class="vsl-acct__sec"><p class="vsl-acct__empty">' +
        (account.failed ? 'We could not load your bookings. <button type="button" class="vsl-acct__link" data-acct="reload">Try again</button>' : "Loading your bookings…") +
        "</p></div>" +
        '<div class="vsl-acct__foot"><button type="button" class="vsl-acct__link" data-acct="out">Sign out</button></div>'
      );
    }
    var upcoming = me.upcoming || [];
    var again = accountAgainList(me);
    var coming =
      '<div class="vsl-acct__sec"><h4>Coming up</h4>' +
      (upcoming.length
        ? upcoming.slice(0, 4).map(accountBookingHtml).join("") + (upcoming.length > 4 ? '<p class="vsl-acct__empty">And ' + (upcoming.length - 4) + " more in all my bookings.</p>" : "")
        : '<p class="vsl-acct__empty">Nothing booked right now.' + (again.length ? "" : " Pick a race and it will show up here.") + "</p>") +
      "</div>";
    var rebook = again.length
      ? '<div class="vsl-acct__sec"><h4>Book again</h4>' +
        again
          .map(function (b) {
            var when = accountWhen(b);
            return (
              '<div class="vsl-acct__again"><div><strong>' + accountEsc(b.activity) + " · " + accountEsc(accountDrivers(b.drivers)) + "</strong>" +
              "<span>" + (b.when ? "Booked for " : "Last raced ") + accountEsc(when.day) + " · " + accountEsc(b.lounge) + "</span></div>" +
              '<a class="vsl-acct__act vsl-acct__act--go" href="' + accountEsc(b.again.url + "#again=" + encodeURIComponent(b.id) + "&k=" + account.key) + '" title="Same race and tickets. You pick the new day and time.">Book again</a></div>'
            );
          })
          .join("") +
        "</div>"
      : "";
    var foot =
      '<div class="vsl-acct__foot">' +
      (me.bookings_url && (upcoming.length || (me.past || []).length) ? '<a href="' + accountEsc(me.bookings_url) + '">All my bookings</a>' : "") +
      (me.account_url ? '<a href="' + accountEsc(me.account_url) + '">' + (me.member ? "Member dashboard" : "My account") + "</a>" : "") +
      '<button type="button" class="vsl-acct__link" data-acct="out">Sign out</button>' +
      "</div>";
    return head + coming + rebook + foot;
  }

  function accountRender() {
    var el = account.el;
    if (!el) return;
    var btn = el.querySelector(".vsl-acct__btn");
    var panel = el.querySelector(".vsl-acct__panel");
    btn.innerHTML = accountButtonHtml();
    btn.setAttribute("data-in", account.key ? "1" : "0");
    btn.setAttribute("aria-label", account.key ? "Your bookings" : "Sign in");
    /* Typing is not thrown away by a redraw of the same form. */
    var typed = panel.querySelector("#vsl-acct-email");
    var keep = typed ? typed.value : "";
    panel.innerHTML = account.key ? accountSignedInHtml() : accountSignedOutHtml();
    var input = panel.querySelector("#vsl-acct-email");
    if (input && keep) input.value = keep;
  }

  function accountOpen(open) {
    var el = account.el;
    if (!el) return;
    var btn = el.querySelector(".vsl-acct__btn");
    el.classList.toggle("vsl-acct--open", open);
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    if (!open) return;
    /* On a phone the panel hangs under the header, edge to edge. */
    el.style.setProperty("--vsl-acct-top", Math.round(btn.getBoundingClientRect().bottom + 8) + "px");
    /* ...and stops above the Book Now bar pinned to the bottom of the screen. */
    var pinned = document.querySelector(".vsl-navbar__mcta");
    var below = pinned ? pinned.getBoundingClientRect() : null;
    el.style.setProperty("--vsl-acct-gap", (below && below.height && below.top < window.innerHeight ? Math.round(window.innerHeight - below.top + 10) : 16) + "px");
    if (account.key) {
      if (!account.loading && Date.now() - account.loadedAt > 60000) accountLoad();
    } else {
      var input = el.querySelector("#vsl-acct-email");
      if (input && window.matchMedia && window.matchMedia("(pointer:fine)").matches) input.focus();
    }
  }

  function accountLoad() {
    if (!account.key || account.loading) return;
    var key = account.key;
    account.loading = true;
    account.failed = false;
    fetch(ACCOUNT_BASE + "/api/my-bookings/me", { headers: { Authorization: "Bearer " + key }, cache: "no-store" })
      .then(function (res) {
        if (res.status === 401) return { signedOut: true };
        if (!res.ok) throw new Error("status " + res.status);
        return res.json();
      })
      .then(function (out) {
        if (account.key !== key) return;
        if (out.signedOut) {
          /* The key ran out, or was signed out somewhere else. */
          account.key = null;
          account.name = null;
          account.me = null;
          accountSave();
        } else {
          account.me = out;
          account.loadedAt = Date.now();
          if (out.first_name && out.first_name !== account.name) {
            account.name = out.first_name;
            accountSave();
          }
        }
      })
      .catch(function () {
        if (account.key === key) account.failed = true;
      })
      .then(function () {
        account.loading = false;
        accountRender();
      });
  }

  function accountNote(form, text, tone) {
    var note = form.querySelector(".vsl-acct__note");
    if (!note) return;
    note.textContent = text;
    if (tone) note.setAttribute("data-tone", tone);
    else note.removeAttribute("data-tone");
  }

  function accountSend(form) {
    var input = form.querySelector("input");
    var send = form.querySelector(".vsl-acct__send");
    var email = input ? input.value.trim() : "";
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      accountNote(form, "Enter your email address.", "bad");
      return;
    }
    if (send.disabled) return;
    send.disabled = true;
    send.textContent = "Sending…";
    fetch(ACCOUNT_BASE + "/api/my-bookings/link", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      /* The page to come back to once the link is opened. */
      body: JSON.stringify({ email: email, back: window.location.href.split("#")[0] })
    })
      .then(function (res) {
        if (res.ok) {
          account.sentTo = email;
          accountRender();
          return;
        }
        send.disabled = false;
        send.textContent = "Email me a sign-in link";
        if (res.status === 429) accountNote(form, "Too many tries. Wait a minute, then try again.", "bad");
        else if (res.status === 400) accountNote(form, "Enter your email address.", "bad");
        else accountNote(form, "We could not send the link just now. Try again in a minute.", "bad");
      })
      .catch(function () {
        send.disabled = false;
        send.textContent = "Email me a sign-in link";
        accountNote(form, "We could not reach Velocity. Check your connection and try again.", "bad");
      });
  }

  function accountSignOut() {
    var key = account.key;
    account.key = null;
    account.name = null;
    account.me = null;
    account.fresh = false;
    account.sentTo = null;
    accountSave();
    accountRender();
    /* The key stops working, not just forgotten here. */
    if (key) fetch(ACCOUNT_BASE + "/api/my-bookings/me", { method: "DELETE", headers: { Authorization: "Bearer " + key }, keepalive: true }).catch(function () {});
  }

  /* Puts the button in the header, between the lounge picker and Book Now. Safe to call again. */
  function mountAccount(root) {
    var actions = root && root.querySelector ? root.querySelector(".vsl-navbar__actions") : null;
    if (!actions || actions.querySelector(".vsl-acct")) return;
    if (!document.querySelector("style[data-vsl-acct]")) {
      var style = document.createElement("style");
      style.setAttribute("data-vsl-acct", "");
      /* Under .vsl-navbar, so the header's own reset (".vsl-navbar *") does not undo the spacing. */
      style.textContent = ACCOUNT_CSS.replace(/(^|[{},])(\.vsl-acct)/g, "$1.vsl-navbar $2");
      document.head.appendChild(style);
    }
    var el = document.createElement("div");
    el.className = "vsl-acct";
    el.innerHTML =
      '<button type="button" class="vsl-acct__btn" aria-haspopup="dialog" aria-expanded="false" aria-controls="vsl-acct-panel"></button>' +
      '<div class="vsl-acct__panel" id="vsl-acct-panel" role="dialog" aria-label="Your Velocity bookings"></div>';
    var cta = actions.querySelector(".vsl-navbar__cta");
    if (cta && cta.parentNode === actions) actions.insertBefore(el, cta);
    else actions.appendChild(el);
    account.el = el;

    /* A click in the panel can redraw it, taking the clicked thing off the page: noted here, so it is not read as a click outside. */
    var clickedInside = false;
    el.addEventListener("click", function (event) {
      var target = event.target;
      clickedInside = true;
      if (target.closest(".vsl-acct__btn")) {
        accountOpen(!el.classList.contains("vsl-acct--open"));
        return;
      }
      var act = target.closest("[data-acct]");
      if (!act) return;
      var what = act.getAttribute("data-acct");
      if (what === "out") accountSignOut();
      else if (what === "reload") accountLoad();
      else if (what === "retry") {
        account.sentTo = null;
        accountRender();
        var input = el.querySelector("#vsl-acct-email");
        if (input) input.focus();
      }
    });
    el.addEventListener("submit", function (event) {
      if (!event.target.classList.contains("vsl-acct__form")) return;
      event.preventDefault();
      accountSend(event.target);
    });
    document.addEventListener("click", function (event) {
      var inside = clickedInside || el.contains(event.target);
      clickedInside = false;
      if (el.classList.contains("vsl-acct--open") && !inside) accountOpen(false);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key !== "Escape" || !el.classList.contains("vsl-acct--open")) return;
      accountOpen(false);
      el.querySelector(".vsl-acct__btn").focus();
    });
    /* Signed in (or out) in another tab: the link from the email often opens in a new one. */
    window.addEventListener("storage", function (event) {
      if (event.key !== ACCOUNT_STORE) return;
      accountRead();
      account.me = null;
      account.loadedAt = 0;
      account.sentTo = null;
      accountRender();
      if (account.key) accountLoad();
    });

    accountRead();
    var arrived = accountTakeKey();
    accountRender();
    if (account.key) accountLoad();
    /* Straight back from the email: show them they are in. */
    if (arrived) accountOpen(true);
  }

  /** Browser tab: 'Page name' : Velocity Staging Site */
  function replicaDocumentTitle(pageTitle) {
    return "'" + pageTitle + "' : Velocity Staging Site";
  }

  function getRepoRootUrl() {
    var script = document.querySelector('script[src*="replica-app.js"]');
    if (script && script.src) {
      try {
        return new URL("../", script.src).href;
      } catch (e) {}
    }
    return new URL("../", window.location.href).href;
  }

  /** Fetch repo assets; tries .html path then extensionless (serve cleanUrls fallback). */
  function fetchReplicaText(relativePath, label) {
    var rel = String(relativePath || "").replace(/^\.\.\//, "");
    var repoRoot = getRepoRootUrl();
    var urls = [
      new URL(rel, repoRoot).href,
      new URL(rel.replace(/\.html(?=[?#]|$)/, ""), repoRoot).href
    ];
    var i = 0;
    function attempt() {
      if (i >= urls.length) {
        return Promise.reject(new Error("Failed to fetch " + (label || rel)));
      }
      var url = urls[i++];
      return fetch(url, { cache: "no-store" }).then(function (res) {
        if (!res.ok) return attempt();
        return res.text();
      }, function () {
        return attempt();
      });
    }
    return attempt();
  }

  /* Keep in sync with velocity-navbar.html HOUSTON_ONLY_SLUGS */
  var HOUSTON_ONLY_SLUGS = {
    about: 1,
    ignition: 1,
    "summer-special": 1,
    "fathers-day": 1,
    "spring-bundles": 1,
    "menu-2025": 1,
    "gift-cards": 1,
    "holiday-parties": 1,
    lemans: 1,
    halloween: 1,
    spookeasy: 1,
    blackfriday: 1,
    nye: 1,
    "2026-racing-bonanza": 1,
    "race-with-velocity": 1,
    "race-with-velocity-2027": 1,
    ambassadors: 1,
    blog: 1
  };

  /* One URL serves both lounges; arriving here must not overwrite the visitor's saved city. */
  var SHARED_LOCATION_PAGE_KEYS = { "gift-cards": 1, "holiday-parties": 1, lemans: 1, halloween: 1, membership: 1, blackfriday: 1, nye: 1, "2026-racing-bonanza": 1, "race-with-velocity": 1, "race-with-velocity-2027": 1, ambassadors: 1 };

  var REPLICA_SLUG_PAGE_KEYS = {
    home: { houston: "home", dallas: "dallas-home" },
    "party-packs": { houston: "party-packs", dallas: "dallas-party-packs" },
    "book-now": { houston: "book-now", dallas: "dallas-book-now" },
    contact: { houston: "contact", dallas: "dallas-contact" },
    "group-events": { houston: "parties-events", dallas: "dallas-parties-events" },
    "corporate-events": { houston: "corporate-events", dallas: "dallas-corporate-events" },
    "food-and-drink": { houston: "food-drink", dallas: "dallas-food-drink" },
    "semi-private": { houston: "semi-private", dallas: "dallas-semi-private" },
    promotions: { houston: "promotions", dallas: "dallas-promotions" },
    buyout: { houston: "buyout", dallas: "dallas-buyout" },
    /* Houston league page not built yet; both locations resolve to the Dallas module */
    leagues: { houston: "dallas-leagues", dallas: "dallas-leagues" },
    about: { houston: "about", dallas: "dallas-home" },
    membership: { houston: "membership", dallas: "membership" },
    "gift-cards": { houston: "gift-cards", dallas: "gift-cards" },
    "holiday-parties": { houston: "holiday-parties", dallas: "holiday-parties" },
    lemans: { houston: "lemans", dallas: "lemans" },
    halloween: { houston: "halloween", dallas: "halloween" },
    spookeasy: { houston: "spookeasy", dallas: "spookeasy" },
    nye: { houston: "nye", dallas: "nye" },
    "2026-racing-bonanza": { houston: "2026-racing-bonanza", dallas: "2026-racing-bonanza" },
    "race-with-velocity": { houston: "race-with-velocity", dallas: "race-with-velocity" },
    "race-with-velocity-2027": { houston: "race-with-velocity-2027", dallas: "race-with-velocity-2027" },
    ambassadors: { houston: "ambassadors", dallas: "ambassadors" },
    ignition: { houston: "ignition", dallas: "dallas-contact" },
    "summer-special": { houston: "summer-special", dallas: "dallas-home" },
    "fathers-day": { houston: "fathers-day", dallas: "dallas-home" }
  };

  window.VSL_REPLICA_BUILD_URL = function (loc, slug) {
    loc = loc === "dallas" ? "dallas" : "houston";
    /* Houston-only pages always resolve to Houston replica keys (matches production nav rewrite). */
    if (HOUSTON_ONLY_SLUGS[slug]) loc = "houston";
    var dallasPages = ["home", "party-packs", "book-now", "contact", "group-events", "corporate-events", "food-and-drink", "semi-private", "promotions", "buyout", "leagues"];
    if (loc === "dallas" && dallasPages.indexOf(slug) === -1) slug = "home";
    var map = REPLICA_SLUG_PAGE_KEYS[slug];
    var key = map ? map[loc] : (loc === "dallas" ? "dallas-home" : "home");
    return "index.html?p=" + key;
  };

  /* Explicit map — do not derive from REPLICA_SLUG_PAGE_KEYS (many slugs share dallas-home). */
  var REPLICA_PAGE_KEY_TO_SLUG = {
    home: "home",
    about: "about",
    "book-now": "book-now",
    "book-now-current": "book-now",
    contact: "contact",
    "food-drink": "food-and-drink",
    ignition: "ignition",
    "menu-2025": "menu-2025",
    membership: "membership",
    "gift-cards": "gift-cards",
    "holiday-parties": "holiday-parties",
    lemans: "lemans",
    halloween: "halloween",
    spookeasy: "spookeasy",
    nye: "nye",
    "2026-racing-bonanza": "2026-racing-bonanza",
    "race-with-velocity": "race-with-velocity",
    "race-with-velocity-2027": "race-with-velocity-2027",
    ambassadors: "ambassadors",
    "parties-events": "group-events",
    "party-packs": "party-packs",
    "semi-private": "semi-private",
    "corporate-events": "corporate-events",
    "fathers-day": "fathers-day",
    "summer-special": "summer-special",
    promotions: "promotions",
    buyout: "buyout",
    "dallas-home": "home",
    "dallas-book-now": "book-now",
    "dallas-book-now-current": "book-now",
    "dallas-contact": "contact",
    "dallas-food-drink": "food-and-drink",
    "dallas-parties-events": "group-events",
    "dallas-party-packs": "party-packs",
    "dallas-semi-private": "semi-private",
    "dallas-corporate-events": "corporate-events",
    "dallas-promotions": "promotions",
    "dallas-buyout": "buyout",
    "dallas-leagues": "leagues",
    "dallas-membership": "membership"
  };

  function replicaSlugFromNavHref(href) {
    if (!href || href.charAt(0) === "#") return null;
    if (/instagram|facebook|tiktok|maps\.|google\.|tripleseat|book-/.test(href)) return null;

    var hashIdx = href.indexOf("#");
    var hrefPath = hashIdx !== -1 ? href.slice(0, hashIdx) : href;

    var qMatch = hrefPath.match(/[?&]p=([^&#]+)/i);
    if (qMatch) {
      var pk = decodeURIComponent(qMatch[1]).toLowerCase();
      if (pk === "spring-bundles") pk = "fathers-day";
      return REPLICA_PAGE_KEY_TO_SLUG[pk] || null;
    }

    if (hrefPath.indexOf("velocitysimlounge.com") !== -1) {
      try {
        var u = new URL(hrefPath, window.location.href);
        var path = u.pathname.replace(/\/+$/, "").toLowerCase();
        if (!path || path === "/") return "home";
        var dallasMatch = path.match(/\/dallas\/([^/]+)$/);
        if (dallasMatch) return dallasMatch[1];
        if (path === "/dallas") return "home";
        var parts = path.split("/").filter(Boolean);
        var last = parts[parts.length - 1];
        if (last === "index.html" && parts.length > 1) last = parts[parts.length - 2];
        if (last === "spring-bundles") return "fathers-day";
        return last || "home";
      } catch (e) {}
    }

    return null;
  }

  function replicaHrefFromSiteUrl(href, loc) {
    if (!href) return null;
    if (/instagram|facebook|tiktok|maps\.|google\.|tripleseat|book-/.test(href)) return null;
    if (window.VSL_LOCATION && href.indexOf("velocitysimlounge.com") !== -1) {
      return toLocalHref(window.VSL_LOCATION.rewriteInternalHref(href, loc));
    }
    return toLocalHref(href);
  }

  window.VSL_REPLICA_TO_LOCAL_HREF = toLocalHref;

  window.VSL_REPLICA_BOOKING_HREF = function (loc) {
    return loc === "dallas" ? "index.html?p=dallas-book-now" : "index.html?p=book-now";
  };

  window.VSL_REPLICA_APPLY_NAV_LINKS = function (loc) {
    loc = loc === "dallas" ? "dallas" : "houston";
    var root = document.getElementById("replica-navbar-root") || document;

    root.querySelectorAll("a[href]").forEach(function (a) {
      var href = a.getAttribute("href");
      if (!href || href.charAt(0) === "#") return;

      var hash = "";
      var hashIdx = href.indexOf("#");
      if (hashIdx !== -1) hash = href.slice(hashIdx);

      var slug = replicaSlugFromNavHref(href);
      if (slug && window.VSL_REPLICA_BUILD_URL) {
        a.setAttribute("href", window.VSL_REPLICA_BUILD_URL(loc, slug) + hash);
        return;
      }

      if (href.indexOf("velocitysimlounge.com") !== -1) {
        var local = replicaHrefFromSiteUrl(href, loc);
        if (local) a.setAttribute("href", local);
      }
    });

    root.querySelectorAll('a[href="https://velocitysimlounge.com/dallas"]').forEach(function (a) {
      a.setAttribute("href", loc === "dallas" ? "index.html?p=dallas-home" : "index.html?p=home");
    });
    var logo = root.querySelector(".vsl-navbar__logo");
    if (logo) logo.setAttribute("href", loc === "dallas" ? "index.html?p=dallas-home" : "index.html?p=home");
  };

  window.VSL_REPLICA_APPLY_FOOTER_LINKS = function (loc) {
    loc = loc === "dallas" ? "dallas" : "houston";
    var root = document.getElementById("replica-footer-root");
    if (!root) return;
    root.querySelectorAll("[data-footer-nav]").forEach(function (a) {
      var href = a.getAttribute("href");
      if (!href) return;

      var hash = "";
      var hashIdx = href.indexOf("#");
      if (hashIdx !== -1) hash = href.slice(hashIdx);

      var slug = replicaSlugFromNavHref(href);
      if (slug && window.VSL_REPLICA_BUILD_URL) {
        a.setAttribute("href", window.VSL_REPLICA_BUILD_URL(loc, slug) + hash);
        return;
      }

      if (href.indexOf("velocitysimlounge.com") !== -1) {
        var local = replicaHrefFromSiteUrl(href, loc);
        if (local) a.setAttribute("href", local);
      }
    });
    var logo = root.querySelector(".vsl-site-footer__logo");
    if (logo) {
      var localHome = window.VSL_REPLICA_BUILD_URL
        ? window.VSL_REPLICA_BUILD_URL(loc, "home")
        : replicaHrefFromSiteUrl("https://velocitysimlounge.com/", loc);
      if (localHome) logo.setAttribute("href", localHome);
    }
  };

  var navbarRoot = document.getElementById("replica-navbar-root");
  var pageRoot = document.getElementById("replica-page-root");
  var footerRoot = document.getElementById("replica-footer-root");
  var params = new URLSearchParams(window.location.search);
  var pageKey = params.get("p") || "home";
  if (pageKey === "spring-bundles") pageKey = "fathers-day";
  if (pageKey === "millionlaps" || pageKey === "million-laps") pageKey = "home";
  var forcedLoc = params.get("loc");
  var revealObserver = null;
  var moduleCache = Object.create(null);
  var pageLoadToken = 0;
  var routerReady = false;

  if (!REPLICA_PAGES[pageKey]) pageKey = "home";

  var MEGA_CARD_IMAGES = [
    "https://velocitysimlounge.com/wp-content/uploads/2026/01/premium-motion-sim-racing-simulator-1024x576.jpg",
    "https://velocitysimlounge.com/wp-content/uploads/2026/04/party_packs_hero-1024x576.webp",
    "https://velocitysimlounge.com/wp-content/uploads/2026/04/how_it_works-1024x576.webp",
    "https://velocitysimlounge.com/wp-content/uploads/2026/04/memberships-1024x576.webp",
    "https://velocitysimlounge.com/wp-content/uploads/2026/04/Corp-page.webp",
    "https://velocitysimlounge.com/wp-content/uploads/2026/04/Velocity_610Launch_QUITNGUYEN_DSCF3971-1024x683.jpg"
  ];

  function normalizePageKey(key) {
    if (!key || key === "spring-bundles") return "fathers-day";
    if (key === "millionlaps" || key === "million-laps") return "home";
    return REPLICA_PAGES[key] ? key : "home";
  }

  function kickExploreMegaPreloads() {
    if (typeof window.vslWarmMegaMenuAssets === "function") {
      window.vslWarmMegaMenuAssets();
      return;
    }
    MEGA_CARD_IMAGES.forEach(function (url) {
      if (!document.querySelector('link[rel="preload"][href="' + url + '"]')) {
        var link = document.createElement("link");
        link.rel = "preload";
        link.as = "image";
        link.href = url;
        document.head.appendChild(link);
      }
      var img = new Image();
      img.decoding = "async";
      img.src = url;
    });
  }

  kickExploreMegaPreloads();
  fetchModuleHtml(normalizePageKey(pageKey));

  function pageKeyFromLocalHref(href) {
    if (!href || href.charAt(0) === "#") return null;
    var match = String(href).match(/(?:^|\/)index\.html\?p=([^&#]+)/i);
    if (!match) return null;
    return normalizePageKey(decodeURIComponent(match[1]));
  }

  function finalizeModuleMount(html, moduleKey) {
    injectModuleHtml(html, moduleKey);
    var mountPage = function () {
      executeInlineScripts(pageRoot);
      applyLocalLinks(pageRoot);
      notifyReplicaAfterLocalLinks(pageRoot);
      applySectionReveals(pageRoot);
      if (typeof window.vslUpdateNavbarActiveLink === "function") {
        window.vslUpdateNavbarActiveLink();
      }
      if (window.VSL_LOCATION && typeof window.VSL_REPLICA_APPLY_FOOTER_LINKS === "function") {
        window.VSL_REPLICA_APPLY_FOOTER_LINKS(window.VSL_LOCATION.readLocation());
      }
      if (typeof window.vslUpdateFooterActiveNav === "function") {
        window.vslUpdateFooterActiveNav();
      }
    };
    var megaReady = window.vslMegaMenuReady || Promise.resolve();
    megaReady.then(function () {
      requestAnimationFrame(mountPage);
    });
  }

  function fetchModuleHtml(key) {
    if (moduleCache[key]) return Promise.resolve(moduleCache[key]);
    var page = REPLICA_PAGES[key];
    if (!page || !page.modulePath) return Promise.resolve(null);
    var moduleUrl = page.modulePath + (page.modulePath.indexOf("?") >= 0 ? "&" : "?") + "_=" + Date.now();
    return fetchReplicaText(moduleUrl, "page module (" + key + ")").then(function (html) {
      moduleCache[key] = html;
      return html;
    });
  }

  function prefetchModulePage(key) {
    key = normalizePageKey(key);
    if (moduleCache[key]) return;
    fetchModuleHtml(key).catch(function () {});
  }

  function ensureVisibleReveals() {
    if (document.hidden || !pageRoot) return;
    pageRoot.querySelectorAll(".vsl-reveal:not(.is-visible)").forEach(function (section) {
      if (isInViewport(section)) section.classList.add("is-visible");
    });
  }

  function executeInlineScripts(scopeNode) {
    var scripts = scopeNode.querySelectorAll("script");
    scripts.forEach(function (script) {
      var replacement = document.createElement("script");
      if (script.src) {
        replacement.src = script.src;
        if (script.type) replacement.type = script.type;
      } else {
        replacement.textContent = script.textContent;
      }
      Array.prototype.slice.call(script.attributes).forEach(function (attr) {
        if (attr.name !== "src" && attr.name !== "type") replacement.setAttribute(attr.name, attr.value);
      });
      script.parentNode.replaceChild(replacement, script);
    });
  }

  function ensureRevealStyles() {
    if (document.getElementById("vsl-replica-reveal-styles")) return;
    var style = document.createElement("style");
    style.id = "vsl-replica-reveal-styles";
    style.textContent = [
      /* Base: gentle lift. No blur — keeps colors accurate and scroll smooth. */
      ".vsl-reveal{opacity:0;transform:translateY(32px);transition:opacity .7s cubic-bezier(.25,.46,.45,.94),transform .7s cubic-bezier(.25,.46,.45,.94);will-change:opacity,transform;}",
      ".vsl-reveal.is-visible{opacity:1;transform:translateY(0);}",

      /* Slide from left */
      ".vsl-reveal--left{transform:translateX(-40px) translateY(16px);}",
      ".vsl-reveal--left.is-visible{transform:translateX(0) translateY(0);}",

      /* Slide from right */
      ".vsl-reveal--right{transform:translateX(40px) translateY(16px);}",
      ".vsl-reveal--right.is-visible{transform:translateX(0) translateY(0);}",

      /* Scale up (images/media) */
      ".vsl-reveal--scale{transform:translateY(24px) scale(.94);transform-origin:center bottom;}",
      ".vsl-reveal--scale.is-visible{transform:translateY(0) scale(1);}",

      /* Staggered children inside revealed sections */
      ".vsl-reveal [data-vsl-stagger]{opacity:0;transform:translateY(18px);transition:opacity .55s cubic-bezier(.25,.46,.45,.94),transform .55s cubic-bezier(.25,.46,.45,.94);}",
      ".vsl-reveal.is-visible [data-vsl-stagger]{opacity:1;transform:translateY(0);transition-delay:calc(var(--vsl-si,0) * 80ms + 80ms);}",

      /* Hero/first section: always visible immediately */
      ".vsl-reveal--hero{opacity:1 !important;transform:none !important;}",
      ".vsl-reveal--hero [data-vsl-stagger]{opacity:1 !important;transform:none !important;}",

      /* Reduced motion */
      "@media(prefers-reduced-motion:reduce){.vsl-reveal,.vsl-reveal [data-vsl-stagger]{opacity:1!important;transform:none!important;transition:none!important;}}"
    ].join("\n");
    document.head.appendChild(style);
  }

  function clearRevealObserver() {
    if (!revealObserver) return;
    revealObserver.disconnect();
    revealObserver = null;
  }

  function pickVariant(section, idx) {
    if (idx === 0) return "vsl-reveal--hero";
    var hasMedia = !!section.querySelector("img, video, picture");
    if (hasMedia && idx % 2 === 0) return "vsl-reveal--scale";
    var cycle = idx % 3;
    if (cycle === 1) return "vsl-reveal--left";
    if (cycle === 2) return "vsl-reveal--right";
    return "";
  }

  function isInViewport(el) {
    var rect = el.getBoundingClientRect();
    return rect.top < window.innerHeight && rect.bottom > 0;
  }

  function applySectionReveals(scope) {
    clearRevealObserver();
    ensureRevealStyles();
    if (!scope) return;

    var sections = scope.querySelectorAll("section");
    if (!sections.length) return;

    sections.forEach(function (section, idx) {
      section.classList.remove("vsl-reveal", "is-visible", "vsl-reveal--hero", "vsl-reveal--left", "vsl-reveal--right", "vsl-reveal--scale");
      section.classList.add("vsl-reveal");

      var variant = pickVariant(section, idx);
      if (variant) section.classList.add(variant);

      /* Hero Eat/Drink/Race tiles run their own clip + word reveal — never stagger them */
      if (section.classList.contains("vsl-home-edr")) {
        section.querySelectorAll(".vsl-home-edr__col[data-vsl-stagger]").forEach(function (col) {
          col.removeAttribute("data-vsl-stagger");
          col.style.removeProperty("--vsl-si");
        });
      } else {
        var children = section.querySelectorAll(":scope > div > h2, :scope > div > h3, :scope > div > p, :scope > div > a[class], :scope > div > div > h2, :scope > div > div > h3, :scope > div > div > p");
        var count = 0;
        children.forEach(function (child) {
          if (count >= 6) return;
          if (child.classList.contains("vsl-home-edr__col")) return;
          child.setAttribute("data-vsl-stagger", "");
          child.style.setProperty("--vsl-si", String(count));
          count++;
        });
      }

      if (isInViewport(section)) {
        section.classList.add("is-visible");
      }
    });

    revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -4% 0px" });

    sections.forEach(function (section) {
      if (!section.classList.contains("is-visible")) {
        revealObserver.observe(section);
      }
    });
  }

  var NAVBAR_LOC_CONFIG = {
    houston: {
      label: "Houston",
      bookingUrl: "https://velocitysimlounge.com/book-now/",
      ariaBook: "Book now at Houston"
    },
    dallas: {
      label: "Dallas",
      bookingUrl: "https://velocitysimlounge.com/dallas/book-now/",
      ariaBook: "Book now at Dallas"
    }
  };

  function syncNavbarLocationDom(loc) {
    if (loc !== "houston" && loc !== "dallas") return;
    var config = NAVBAR_LOC_CONFIG[loc];
    if (!config) return;
    var bookHref = toLocalHref(config.bookingUrl) || config.bookingUrl;
    var root = document.getElementById("replica-navbar-root") || document;
    root.querySelectorAll("[data-book-now-location]").forEach(function (el) {
      el.textContent = config.label;
    });
    root.querySelectorAll("[data-sticky-location]").forEach(function (el) {
      el.textContent = config.label;
    });
    root.querySelectorAll("[data-book-now-primary]").forEach(function (el) {
      el.href = bookHref;
      el.setAttribute("aria-label", config.ariaBook);
    });
    root.querySelectorAll("[data-sticky-book-now]").forEach(function (el) {
      el.href = bookHref;
    });
    root.querySelectorAll("[data-book-now-mobile-primary]").forEach(function (el) {
      el.href = bookHref;
    });
    root.querySelectorAll("[data-location-option]").forEach(function (el) {
      var isCurrent = el.getAttribute("data-location-option") === loc;
      el.classList.toggle("is-current", isCurrent);
      if (isCurrent) el.setAttribute("aria-current", "true");
      else el.removeAttribute("aria-current");
    });
    root.querySelectorAll("[data-loc-detail]").forEach(function (el) {
      el.classList.toggle("is-active", el.getAttribute("data-loc-detail") === loc);
    });
  }

  function resolveLocationFromPageKey(key) {
    key = String(key || pageKey || "home");
    if (SHARED_LOCATION_PAGE_KEYS[key]) return null;
    if (window.VSL_LOCATION && window.VSL_LOCATION.locationFromPageKey) {
      return window.VSL_LOCATION.locationFromPageKey(key);
    }
    return key.indexOf("dallas-") === 0 || key === "dallas-home" ? "dallas" : "houston";
  }

  function syncLocationState(loc, source) {
    loc = loc === "dallas" ? "dallas" : "houston";
    if (forcedLoc) {
      var forced = String(forcedLoc).toLowerCase();
      if (forced === "houston" || forced === "dallas") loc = forced;
    }
    try {
      localStorage.setItem("vslPreferredLocation", loc);
    } catch (e) {}
    syncNavbarLocationDom(loc);
    try {
      window.dispatchEvent(new CustomEvent("_vslLocationChanged", {
        detail: { location: loc, source: source || "replica-router" }
      }));
    } catch (e) {}
    return loc;
  }

  function setLocationFromPageKey() {
    var loc = resolveLocationFromPageKey(pageKey);
    if (loc !== "dallas" && loc !== "houston") return;
    syncLocationState(loc, "replica-page-key");
  }

  function replicaTargetPageKey(loc, slug) {
    var targetUrl = window.VSL_REPLICA_BUILD_URL(loc, slug || "home");
    return (new URLSearchParams(String(targetUrl).split("?")[1] || "")).get("p") || "home";
  }

  window.VSL_REPLICA_SWITCH_LOCATION = function (loc) {
    loc = loc === "dallas" ? "dallas" : "houston";
    var slug = window.VSL_LOCATION && window.VSL_LOCATION.getPageSlug
      ? window.VSL_LOCATION.getPageSlug()
      : "home";
    var targetKey = replicaTargetPageKey(loc, slug);
    if (targetKey !== pageKey) {
      return navigateToPageKey(targetKey);
    }
    syncLocationState(loc, "replica-switch-same-page");
    return Promise.resolve();
  };

  function setLocationFromQuery() {
    setLocationFromPageKey();
  }

  function normalizePath(pathname) {
    if (!pathname) return "/";
    if (pathname.length > 1 && pathname.charAt(pathname.length - 1) !== "/") return pathname + "/";
    return pathname;
  }

  function toLocalHref(rawHref) {
    if (!rawHref) return null;
    if (rawHref.charAt(0) === "#") return rawHref;
    if (rawHref.indexOf("mailto:") === 0 || rawHref.indexOf("tel:") === 0 || rawHref.indexOf("javascript:") === 0) return null;

    var parsed;
    try {
      parsed = new URL(rawHref, window.location.href);
    } catch (e) {
      return null;
    }

    // Roverd booking: never rewrite to replica routes — modals/iframes and CTAs
    // depend on the real https://book… URLs.
    if (parsed.hostname === "book.velocitysimlounge.com" ||
        parsed.hostname === "book-dtx.velocitysimlounge.com") {
      return null;
    }

    // Already staging-site URLs (path includes /VelocityStagingSite/).
    if (parsed.origin === window.location.origin && parsed.pathname.indexOf("/VelocityStagingSite/") !== -1) {
      var tailPath = "/" + parsed.pathname.split("/VelocityStagingSite/")[1];
      var mappedTail = NAV_PATH_MAP[tailPath] || NAV_PATH_MAP[normalizePath(tailPath)] || NAV_PATH_MAP[parsed.pathname];
      if (mappedTail) {
        if (parsed.hash) mappedTail += parsed.hash;
        return mappedTail;
      }
      return parsed.pathname.split("/VelocityStagingSite/")[1] + parsed.search + parsed.hash;
    }

    // Known external booking/event hosts should stay inside local mock.
    if (EXTERNAL_LOCAL_MAP[parsed.hostname]) {
      return EXTERNAL_LOCAL_MAP[parsed.hostname];
    }

    var isVelocityHost =
      parsed.hostname === "velocitysimlounge.com" ||
      parsed.hostname === "www.velocitysimlounge.com";
    if (!isVelocityHost && parsed.origin !== window.location.origin) return null;

    var localHref = NAV_PATH_MAP[normalizePath(parsed.pathname)] || NAV_PATH_MAP[parsed.pathname];
    if (!localHref) return null;

    if (parsed.hash) localHref += parsed.hash;
    return localHref;
  }

  function applyLocalLinks(scope) {
    if (!scope) return;
    scope.querySelectorAll("a[href]").forEach(function (a) {
      var mapped = toLocalHref(a.getAttribute("href"));
      if (!mapped) return;
      a.setAttribute("href", mapped);
    });
  }

  function notifyReplicaAfterLocalLinks(scope) {
    try {
      window.dispatchEvent(new CustomEvent("vslReplicaAfterLocalLinks", { detail: { scope: scope } }));
    } catch (e) {}
  }

  function localizeNavbarLinks() {
    if (!navbarRoot) return;

    var loc = window.VSL_LOCATION ? window.VSL_LOCATION.readLocation() : "houston";
    var logo = navbarRoot.querySelector(".vsl-navbar__logo");
    if (logo) {
      logo.setAttribute("href", loc === "dallas" ? "index.html?p=dallas-home" : "index.html?p=home");
    }

    navbarRoot.querySelectorAll("img[src^='navbar-assets/']").forEach(function (img) {
      img.src = "../" + img.getAttribute("src");
    });

    if (typeof window.VSL_REPLICA_APPLY_NAV_LINKS === "function") {
      window.VSL_REPLICA_APPLY_NAV_LINKS(loc);
      return;
    }

    navbarRoot.querySelectorAll("a[href]").forEach(function (a) {
      var href = a.getAttribute("href");
      if (!href || href.charAt(0) === "#") return;

      // Handle anchors used by mobile location buttons.
      if (href === "#") {
        var mobileLoc = a.getAttribute("data-mobile-location");
        if (mobileLoc === "dallas" || mobileLoc === "houston") {
          a.setAttribute("href", mobileLoc === "dallas" ? "index.html?p=dallas-home" : "index.html?p=contact");
        }
        return;
      }

      var mapped = toLocalHref(href);
      if (mapped) a.setAttribute("href", mapped);
    });
  }

  function makeHomeMarkup() {
    return (
      '<section class="vsl-local-home">' +
      '<div class="vsl-local-home__inner">' +
      "<h1>Velocity Staging Site</h1>" +
      "<p>This staging build mirrors your current modules and navbar for review/testing.</p>" +
      '<ul class="vsl-local-grid">' +
      '<li><a href="index.html?p=book-now">Book Now (booking journey trial)</a></li>' +
      '<li><a href="index.html?p=book-now-current">Book Now (current live page)</a></li>' +
      '<li><a href="index.html?p=about">About / How It Works</a></li>' +
      '<li><a href="index.html?p=food-drink">Food &amp; Drink</a></li>' +
      '<li><a href="index.html?p=menu-2025">Menu 2025</a></li>' +
      '<li><a href="index.html?p=parties-events">Group Events</a></li>' +
      '<li><a href="index.html?p=corporate-events">Corporate Events</a></li>' +
      '<li><a href="index.html?p=semi-private">Semi-Private</a></li>' +
      '<li><a href="index.html?p=party-packs">Party Packs</a></li>' +
      '<li><a href="index.html?p=membership">Membership</a></li>' +
      '<li><a href="index.html?p=gift-cards">Gift Cards</a></li>' +
      '<li><a href="index.html?p=holiday-parties">Holiday Parties</a></li>' +
      '<li><a href="index.html?p=lemans">3-Hour Le Mans Endurance</a></li>' +
      '<li><a href="index.html?p=halloween">Fast &amp; Frightening Halloween Party</a></li>' +
      '<li><a href="index.html?p=spookeasy">Spookeasy Halloween Party (tickets)</a></li>' +
      '<li><a href="index.html?p=nye">New Year&rsquo;s Eve Party + NYE 26 Grand Prix</a></li>' +
      '<li><a href="index.html?p=2026-racing-bonanza">2026 End of Year Racing Bonanza</a></li>' +
      '<li><a href="index.html?p=race-with-velocity">Race With Velocity: 2027 Racer Support Program</a></li>' +
      '<li><a href="index.html?p=ambassadors">Velocity Ambassadors: 2027 Ambassador Program</a></li>' +
      '<li><a href="index.html?p=halloween-banner">Halloween home popup (preview)</a></li>' +
      '<li><a href="index.html?p=nye-banner">New Year&rsquo;s Eve home popup (preview)</a></li>' +
      '<li><a href="index.html?p=fathers-day">Father\'s Day Bundles</a></li>' +
      '<li><a href="index.html?p=summer-special">Student Summer Special</a></li>' +
      '<li><a href="index.html?p=promotions">Promotions</a></li>' +
      '<li><a href="index.html?p=buyout">Full Venue Buyout</a></li>' +
      '<li><a href="index.html?p=contact">Contact (Houston)</a></li>' +
      "</ul>" +
      "<h2>Dallas pages</h2>" +
      '<ul class="vsl-local-grid">' +
      '<li><a href="index.html?p=dallas-home">Dallas Home</a></li>' +
      '<li><a href="index.html?p=dallas-book-now">Dallas Book Now (booking journey trial)</a></li>' +
      '<li><a href="index.html?p=dallas-book-now-current">Dallas Book Now (current live page)</a></li>' +
      '<li><a href="index.html?p=dallas-contact">Dallas Contact</a></li>' +
      '<li><a href="index.html?p=dallas-party-packs">Dallas Party Packs</a></li>' +
      '<li><a href="index.html?p=dallas-parties-events">Dallas Group Events</a></li>' +
      '<li><a href="index.html?p=dallas-corporate-events">Dallas Corporate Events</a></li>' +
      '<li><a href="index.html?p=dallas-food-drink">Dallas Food &amp; Drink</a></li>' +
      '<li><a href="index.html?p=dallas-semi-private">Dallas Semi-Private</a></li>' +
      '<li><a href="index.html?p=dallas-promotions">Dallas Promotions</a></li>' +
      '<li><a href="index.html?p=dallas-buyout">Dallas Buyout</a></li>' +
      '<li><a href="index.html?p=dallas-leagues">Dallas Leagues</a></li>' +
      '<li><a href="index.html?p=dallas-membership">Dallas Membership</a></li>' +
      "</ul>" +
      "</div>" +
      "</section>"
    );
  }

  function clearModuleHeadAssets(moduleKey) {
    document.querySelectorAll('[data-vsl-module-asset="' + moduleKey + '"]').forEach(function (el) {
      el.remove();
    });
  }

  /** Hoist <style>/<link> into <head> so module CSS applies reliably (innerHTML in a div can miss rules). */
  function injectModuleHtml(html, moduleKey) {
    clearModuleHeadAssets(moduleKey);
    var wrapper = document.createElement("div");
    wrapper.innerHTML = html.trim();
    wrapper.querySelectorAll("style, link[rel='stylesheet'], link[rel='preconnect']").forEach(function (el) {
      el.setAttribute("data-vsl-module-asset", moduleKey);
      document.head.appendChild(el);
    });
    applyPracticeBooking(wrapper, moduleKey);
    pageRoot.innerHTML = wrapper.innerHTML;
    applyPracticeEvents();
  }

  function loadModulePage(options) {
    options = options || {};
    var expectedToken = options.token;
    var key = normalizePageKey(pageKey);
    pageKey = key;
    var page = REPLICA_PAGES[pageKey];
    document.title = replicaDocumentTitle(page.title);

    function isStale() {
      return expectedToken != null && expectedToken !== pageLoadToken;
    }

    if (!page.modulePath) {
      clearModuleHeadAssets(pageKey);
      if (!isStale()) {
        pageRoot.innerHTML = makeHomeMarkup();
        applySectionReveals(pageRoot);
      }
      return Promise.resolve();
    }

    if (moduleCache[pageKey]) {
      if (!isStale()) finalizeModuleMount(moduleCache[pageKey], pageKey);
      document.title = replicaDocumentTitle(page.title);
      return Promise.resolve();
    }

    return fetchModuleHtml(pageKey)
      .then(function (html) {
        if (isStale()) return;
        finalizeModuleMount(html, pageKey);
        document.title = replicaDocumentTitle(page.title);
      })
      .catch(function (err) {
        if (isStale()) return;
        document.title = replicaDocumentTitle(page.title);
        pageRoot.innerHTML =
          '<div style="padding:24px;color:#eaeaea;font-family:Inter,sans-serif;">' +
          "<h2>Unable to load page module</h2>" +
          "<p>" + err.message + "</p>" +
          "</div>";
      });
  }

  function navigateToPageKey(nextKey, options) {
    options = options || {};
    nextKey = normalizePageKey(nextKey);
    if (!routerReady) {
      window.location.href = "index.html?p=" + nextKey + (window.location.hash || "");
      return Promise.resolve();
    }
    if (nextKey === pageKey && !options.force) return Promise.resolve();

    var token = ++pageLoadToken;
    pageKey = nextKey;
    notifyReplicaNavigate(nextKey);
    /* A clicked link's own #anchor (options.hash) goes on the URL and is scrolled to once the
       page is in, as the live site does on a real navigation. */
    var nextUrl = "index.html?p=" + pageKey + (options.hash || window.location.hash || "");

    if (options.replace) history.replaceState({ p: pageKey }, "", nextUrl);
    else history.pushState({ p: pageKey }, "", nextUrl);

    document.title = replicaDocumentTitle(REPLICA_PAGES[pageKey].title);
    setLocationFromPageKey();

    return loadModulePage({ token: token }).then(function () {
      if (options.scrollTop !== false) window.scrollTo(0, 0);
      ensureVisibleReveals();
      loadPromoBanner();
      if (options.hash) scrollToReplicaAnchor(options.hash, token);
    });
  }

  /* Jump to a link's #anchor on the page just loaded. Runs again shortly after, because
     images and live data can move the target once they arrive. */
  function scrollToReplicaAnchor(hash, token) {
    var id = "";
    try { id = decodeURIComponent(String(hash).replace(/^#/, "")); } catch (e) { return; }
    if (!id) return;
    function jump() {
      if (token !== pageLoadToken) return;
      var el = document.getElementById(id);
      if (el) el.scrollIntoView({ block: "start" });
    }
    jump();
    window.setTimeout(jump, 700);
  }

  function notifyReplicaNavigate(nextKey) {
    try {
      window.dispatchEvent(new CustomEvent("vslReplicaNavigate", { detail: { pageKey: nextKey } }));
    } catch (e) {}
  }

  window.VSL_REPLICA_NAVIGATE = function (urlOrKey) {
    if (!urlOrKey) return Promise.resolve();
    var key = pageKeyFromLocalHref(urlOrKey) || normalizePageKey(String(urlOrKey).replace(/^.*[?&]p=/, "").split(/[#&]/)[0]);
    return navigateToPageKey(key);
  };

  function loadFooter() {
    if (!footerRoot) return Promise.resolve();
    return fetchReplicaText("../velocity-footer.html", "footer")
      .then(function (html) {
        footerRoot.innerHTML = html;
        executeInlineScripts(footerRoot);
        applyLocalLinks(footerRoot);
        notifyReplicaAfterLocalLinks(footerRoot);
      })
      .catch(function (err) {
        if (window.console && console.warn) console.warn("[Staging] Footer load failed:", err.message);
      });
  }

  function loadPromoBanner() {
    /* The Dallas league banner is retired (league cancelled Oct 2026) and only
       loads on its own preview key. The New Year's Eve popup owns the Houston and
       Dallas home pages until 1am on Jan 1 (its script hides it after). The
       Halloween popup ended Oct 31 and only loads on its own preview key. ROC stays on
       Book Now (its own script hides it after Sept 19). Nodes are moved to
       <body>, so drop any previous copy before injecting the page's banner. */
    var promoRoot = document.getElementById("replica-promo-root");
    [
      "roc-promo-card", "roc-promo-minimized", "roc-promo-strip", "roc-promo-strip-spacer",
      "sb-promo-card", "sb-promo-minimized", "sb-promo-strip", "sb-promo-strip-spacer",
      "dlg-promo-card", "dlg-promo-minimized", "dlg-promo-strip", "dlg-promo-strip-spacer",
      "hw-promo-card", "hw-promo-minimized",
      "nye-promo-card", "nye-promo-minimized"
    ].forEach(function (id) {
      var nodes = document.querySelectorAll("#" + id);
      for (var i = nodes.length - 1; i >= 0; i--) {
        if (nodes[i].parentNode) nodes[i].parentNode.removeChild(nodes[i]);
      }
    });
    if (promoRoot) promoRoot.innerHTML = "";
    if (!promoRoot) return Promise.resolve();
    if (pageKey === "league-banner") {
      return fetchReplicaText("../Dallas/Leagues/league-promo-banner.html", "league banner")
        .then(function (html) {
          promoRoot.innerHTML = html;
          executeInlineScripts(promoRoot);
        })
        .catch(function (err) {
          if (window.console && console.warn) console.warn("[Staging] League banner load failed:", err.message);
        });
    }
    if (pageKey === "home" || pageKey === "dallas-home" || pageKey === "nye-banner") {
      return fetchReplicaText("../New Years Eve/nye-promo-banner.html", "New Year's Eve banner")
        .then(function (html) {
          promoRoot.innerHTML = html;
          /* Point the buttons at the staging New Year's Eve page before the script moves the card to <body>. */
          applyLocalLinks(promoRoot);
          executeInlineScripts(promoRoot);
        })
        .catch(function (err) {
          if (window.console && console.warn) console.warn("[Staging] New Year's Eve banner load failed:", err.message);
        });
    }
    if (pageKey === "halloween-banner") {
      return fetchReplicaText("../Halloween/halloween-promo-banner.html", "Halloween banner")
        .then(function (html) {
          promoRoot.innerHTML = html;
          executeInlineScripts(promoRoot);
        })
        .catch(function (err) {
          if (window.console && console.warn) console.warn("[Staging] Halloween banner load failed:", err.message);
        });
    }
    if (
      pageKey !== "book-now" &&
      pageKey !== "dallas-book-now" &&
      pageKey !== "roc-banner"
    ) {
      return Promise.resolve();
    }
    return fetchReplicaText("../Race of Champions/race-of-champions-promo-banner.html", "promo banner")
      .then(function (html) {
        promoRoot.innerHTML = html;
        executeInlineScripts(promoRoot);
      })
      .catch(function (err) {
        if (window.console && console.warn) console.warn("[Staging] Promo banner load failed:", err.message);
      });
  }

  function loadVslLocation() {
    return fetchReplicaText("../vsl-location.js?v=20261009a", "vsl-location.js")
      .then(function (js) {
        var s = document.createElement("script");
        s.textContent = js;
        document.head.appendChild(s);
      });
  }

  loadVslLocation()
    .catch(function () {})
    .then(function () {
      return fetchReplicaText("../velocity-navbar.html?v=20261009a", "navbar");
    })
    .then(function (html) {
      navbarRoot.innerHTML = html;
      setLocationFromQuery();
      executeInlineScripts(navbarRoot);
      localizeNavbarLinks();
      applyLocalLinks(navbarRoot);
      if (typeof window.vslUpdateNavbarActiveLink === "function") {
        window.vslUpdateNavbarActiveLink();
      }
      setLocationFromQuery();
      if (window.VSL_LOCATION) syncNavbarLocationDom(window.VSL_LOCATION.readLocation());
      mountAccount(navbarRoot);
      return loadModulePage();
    })
    .then(loadFooter)
    .then(function () {
      if (window.VSL_LOCATION && typeof window.VSL_REPLICA_APPLY_FOOTER_LINKS === "function") {
        window.VSL_REPLICA_APPLY_FOOTER_LINKS(window.VSL_LOCATION.readLocation());
      }
      routerReady = true;
      try {
        /* A refresh with a booking open keeps its place in the history, and the booking is opened again. */
        var bookingWasOpen = bookingStep(history.state) > 0 && history.state.p === pageKey;
        if (bookingWasOpen) bookingReopen();
        else history.replaceState({ p: pageKey }, "", window.location.pathname + window.location.search + window.location.hash);
      } catch (e) {}
      return loadPromoBanner();
    })
    .catch(function (err) {
      document.title = replicaDocumentTitle("Navbar");
      navbarRoot.innerHTML = "";
      pageRoot.innerHTML =
        '<div style="padding:24px;color:#eaeaea;font-family:Inter,sans-serif;">' +
        "<h2>Unable to load navbar</h2>" +
        "<p>" + err.message + "</p>" +
        "</div>";
    });

  document.addEventListener("click", function (evt) {
    var a = evt.target && evt.target.closest ? evt.target.closest("a[href]") : null;
    if (!a) return;
    if (a.target === "_blank" || evt.metaKey || evt.ctrlKey || evt.shiftKey || evt.altKey) return;

    var href = a.getAttribute("href");
    if (!href || href.charAt(0) === "#") return;

    var mapped = toLocalHref(href) || href;
    var key = pageKeyFromLocalHref(mapped);
    if (!key) return;

    evt.preventDefault();
    var hashAt = mapped.indexOf("#");
    navigateToPageKey(key, hashAt !== -1 && hashAt < mapped.length - 1 ? { hash: mapped.slice(hashAt) } : undefined);
  });

  window.addEventListener("popstate", function (evt) {
    if (!routerReady) return;
    var key = normalizePageKey((evt.state && evt.state.p) || new URLSearchParams(window.location.search).get("p") || "home");
    navigateToPageKey(key, { replace: true, scrollTop: false, force: true });
  });

  document.addEventListener("mouseover", function (evt) {
    var a = evt.target && evt.target.closest ? evt.target.closest("a[href]") : null;
    if (!a) return;
    var mapped = toLocalHref(a.getAttribute("href")) || a.getAttribute("href");
    var key = pageKeyFromLocalHref(mapped);
    if (key) prefetchModulePage(key);
  }, true);

  document.addEventListener("visibilitychange", ensureVisibleReveals);
  window.addEventListener("pageshow", ensureVisibleReveals);

  window.addEventListener("_vslLocationChanged", function (e) {
    if (!e.detail || !e.detail.location) return;
    var loc = e.detail.location;
    if (typeof window.VSL_REPLICA_APPLY_NAV_LINKS === "function") {
      window.VSL_REPLICA_APPLY_NAV_LINKS(loc);
    }
    if (typeof window.vslUpdateNavbarActiveLink === "function") {
      window.vslUpdateNavbarActiveLink();
    }
    if (typeof window.VSL_REPLICA_APPLY_FOOTER_LINKS === "function") {
      window.VSL_REPLICA_APPLY_FOOTER_LINKS(loc);
    }
    if (typeof window.vslUpdateFooterActiveNav === "function") {
      window.vslUpdateFooterActiveNav();
    }
    syncNavbarLocationDom(loc);
  });
})();
