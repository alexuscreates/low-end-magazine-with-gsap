/* ==========================================================================
   LOW END — main.js (skeleton)
   The structure is here; the code inside each function is yours to write.
   Order matters: data first (so the lists exist), then motion.
   ========================================================================== */

// 1. Register plugins -------------------------------------------------------
// TODO: register ScrollTrigger and SplitText with gsap.

// 2. Load data --------------------------------------------------------------
/**
 * Fetch a JSON file from /data and return the parsed array.
 * Practice: async/await, response.ok, try/catch.
 * @param {string} path e.g. "data/stories.json"
 * @returns {Promise<Array>}
 */
async function loadJSON(path) {
  // TODO
}

/**
 * Build the story index rows from the data and put them in [data-list="stories"].
 * Use textContent for values from the JSON, never innerHTML with raw data.
 * @param {Array} stories
 */
function renderStories(stories) {
  // TODO
}

function renderCrate(records) {
  // TODO
}

function renderListings(shows) {
  // TODO
}

// 3. Motion -----------------------------------------------------------------
// Each section gets its own function so you can build and test one at a time.
// The motion notes in Figma (right of the homepage) describe each one.

function initSmoothScroll() {}   // Lenis + ScrollTrigger.update
function initPreloader() {}      // counter 000 → 100, then wipe up
function initNav() {}            // solid after the hero
function initMenu() {}           // one timeline: play() to open, reverse() to close
function initCursor() {}         // dot follows the mouse with gsap.quickTo
function initHero() {}           // load timeline + scrubbed sink on scroll
function initCover() {}          // photo reveal, tag drawing, quote highlight
function initSpread() {}         // underline draw, "Rooms, not stages.", year counter
function initStoryIndex() {}     // hover image that follows the cursor
function initStoopTalk() {}      // stair letters, pinned quote fill
function initMarquee() {}        // loop + scroll velocity
function initCrate() {}          // colour flood + record hovers + player
function initListings() {}       // row hover states
function initNewsletter() {}     // form validation + success state
function initFooter() {}         // wordmark rises letter by letter

// 4. Start ------------------------------------------------------------------
async function init() {
  // TODO: load the three JSON files (in parallel?), render them,
  // then start motion. Use gsap.matchMedia() so every animation has a
  // prefers-reduced-motion version (usually: no animation, content visible).
}

init();
