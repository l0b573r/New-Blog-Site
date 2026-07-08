/* ===================================================================
   POSTS DATA
   Every essay on the site is listed here. When you write a new one:
     1. Copy essays/_template.html to essays/your-post-slug.html
        and fill it in.
     2. Add one object to the POSTS array below, newest at the top.
     3. That's it — index.html and essays.html both read from here.

   category must be one of:
   "skate" | "snow" | "golf" | "warhammer" | "art" | "language"
   (or add your own — just add a matching filter button in essays.html)
   =================================================================== */

const POSTS = [
  {
    title: "Building a 500pt Interrogation Conclave list",
    date: "2026-06-14",
    category: "warhammer",
    url: "essays/dark-angels-500-list.html",
    excerpt: "Notes on putting together a small Dark Angels Crusade force around the Interrogation Conclave, and why 500 points forces better decisions than 2000 ever does."
  },
  {
    title: "The first clean line",
    date: "2026-05-02",
    category: "skate",
    url: "essays/first-flatground-line.html",
    excerpt: "It took longer than I'll admit to land a boring, unremarkable line — and that was exactly the point."
  },
  {
    title: "Talking to no one in Spanish",
    date: "2026-04-18",
    category: "language",
    url: "essays/spanish-voice-notes.html",
    excerpt: "Voice-to-text practice sessions and what it's like to be corrected by an app instead of a person."
  }
];

/* category display names + colors are cosmetic only, edit freely */
const CATEGORIES = {
  skatebarding:     "Skateboarding",
  philosophy:      "Philosophy",
  warhammer: "Warhammer",
  art:       "Art",
  projects:  "projects",
};
