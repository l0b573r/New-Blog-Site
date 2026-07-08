/* ===================================================================
   SIGNAL LOG — behavior
   No build step, no dependencies. Just vanilla JS.
   =================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  runBootLine();
  renderVisitorCount();
  renderLatestPosts();
  renderFullPostList();
});

/* ---------- typing effect on the homepage hero ---------- */
function runBootLine() {
  const el = document.getElementById("boot-line");
  if (!el) return;
  const full = el.dataset.text || el.textContent || "";
  el.textContent = "";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) {
    el.textContent = full;
    return;
  }

  let i = 0;
  const speed = 28;
  function tick() {
    el.textContent = full.slice(0, i);
    i++;
    if (i <= full.length) setTimeout(tick, speed);
  }
  tick();
}

/* ---------- local, honest "visitor counter" ----------
   This only counts visits on THIS browser (localStorage), like the old
   webring counters, but without pretending to track anyone globally.
   Swap in a real analytics/counter service later if you want a shared
   number — see README for options. */
function renderVisitorCount() {
  const el = document.getElementById("visit-count");
  if (!el) return;
  const key = "signal-log-visits";
  const count = parseInt(localStorage.getItem(key) || "0", 10) + 1;
  localStorage.setItem(key, String(count));
  el.textContent = String(count).padStart(6, "0");
}

/* ---------- render latest N posts on the homepage ---------- */
function renderLatestPosts(limit = 3) {
  const el = document.getElementById("latest-posts");
  if (!el || typeof POSTS === "undefined") return;

  const sorted = [...POSTS].sort((a, b) => new Date(b.date) - new Date(a.date));
  el.innerHTML = sorted.slice(0, limit).map(postEntryHTML).join("");
}

/* ---------- render the full, filterable archive on essays.html ---------- */
function renderFullPostList() {
  const listEl = document.getElementById("post-list");
  if (!listEl || typeof POSTS === "undefined") return;

  const sorted = [...POSTS].sort((a, b) => new Date(b.date) - new Date(a.date));

  function draw(filter) {
    const items = filter === "all" ? sorted : sorted.filter(p => p.category === filter);
    listEl.innerHTML = items.length
      ? items.map(postEntryHTML).join("")
      : `<p class="form-note">Nothing filed under this category yet.</p>`;
  }

  draw("all");

  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      draw(btn.dataset.filter);
    });
  });
}

function postEntryHTML(post) {
  const label = (typeof CATEGORIES !== "undefined" && CATEGORIES[post.category]) || post.category;
  return `
    <article class="log-entry">
      <div class="log-meta">
        <span>${formatDate(post.date)}</span>
        <span class="tag">${label}</span>
      </div>
      <h3><a href="${post.url}">${post.title}</a></h3>
      <p>${post.excerpt}</p>
      <a class="read-more" href="${post.url}">read the full entry &rarr;</a>
    </article>
  `;
}

function formatDate(iso) {
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "2-digit" });
}
