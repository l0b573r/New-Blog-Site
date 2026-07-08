# Signal Log

A retro terminal-styled personal site for writing about whatever you're
currently into — skate, snow, golf, Warhammer, art, Spanish, or anything
else you add later. Plain HTML/CSS/JS, no build step, no framework,
no dependencies beyond two Google Fonts.

## File structure

```
.
├── index.html                  homepage — hero + latest 3 posts + subscribe box
├── essays.html                 full archive with category filters
├── css/
│   └── style.css               all styling, colors/fonts as CSS variables at the top
├── js/
│   ├── posts-data.js           list of every post — edit this when you publish
│   └── script.js               typing effect, visitor counter, post rendering
└── essays/
    ├── _template.html          copy this to start a new post
    ├── dark-angels-500-list.html
    ├── first-flatground-line.html
    └── spanish-voice-notes.html
```

## Publishing a new post

1. Copy `essays/_template.html` to `essays/your-slug-here.html`.
2. Fill in the title, date, category tag, and body text. Delete the
   placeholder paragraphs.
3. Open `js/posts-data.js` and add one entry to the top of the `POSTS`
   array:

   ```js
   {
     title: "Your post title",
     date: "2026-07-05",
     category: "skate", // skate | snow | golf | warhammer | art | language
     url: "essays/your-slug-here.html",
     excerpt: "One sentence that shows up in the list views."
   }
   ```

4. Commit and push. The homepage and archive page both read from this
   file automatically — no other edits needed.

Adding a brand-new category (say, `music`)? Add it to `CATEGORIES` in
`posts-data.js`, then add a matching `<button class="filter-btn" data-filter="music">`
in `essays.html` and a directory line in `index.html` if you want it listed.

## Setting up the subscribe form

The subscribe boxes on `index.html`, `essays.html`, and every essay page
post to **Buttondown**, a small newsletter service with a generous free
tier and a static-friendly signup form — no backend or server code needed
on your end.

1. Create a free account at https://buttondown.email
2. In your Buttondown settings, find your username (it's in your
   subscriber page URL: `buttondown.email/yourusername`).
3. In every file that has a form like this, replace `YOUR-USERNAME`:

   ```html
   <form action="https://buttondown.email/api/emails/embed-subscribe/YOUR-USERNAME" ...>
   ```

   Files with a subscribe form: `index.html`, `essays.html`, and each
   file in `essays/`.
4. Whenever you write a new post, Buttondown can also send it as an
   actual email — either paste the content into a Buttondown draft, or
   set up their RSS-to-email feature so it goes out automatically. Their
   docs walk through both: https://docs.buttondown.email

**Alternatives**, if you'd rather not use Buttondown:
- **Formspree** (https://formspree.io) — collects emails into a
  dashboard/CSV; you'd send updates manually from your own email client.
  Swap the form `action` to your Formspree endpoint.
- **Mailchimp / ConvertKit** — both offer embeddable signup forms with a
  similar plain-HTML-form pattern; swap the `<form>` block for the embed
  code they give you.

## Deploying to GitHub Pages

1. Create a new repo on GitHub and push this folder to it.
2. In the repo, go to **Settings → Pages**.
3. Under "Build and deployment", set Source to **Deploy from a branch**,
   branch `main`, folder `/ (root)`.
4. Save. GitHub will give you a URL like
   `https://yourusername.github.io/your-repo-name/` within a minute or two.
5. (Optional) Add a custom domain under the same Pages settings.

No build step, no `node_modules`, nothing to compile — it's static files
served as-is.

## Customizing the look

Everything visual lives in the `:root` block at the top of
`css/style.css` — background, text, and accent colors, plus the two
font families. Change those variables and the whole site updates.

Currently:
- Background: deep navy-black (`#0a0e16`)
- Primary text: amber (`#ffb347`) — the "phosphor" color
- Accent: dusty teal (`#4fd1c5`) — links and highlights
- Display font: Press Start 2P (headings)
- Body font: Space Mono (everything else)

The scanline overlay, terminal window chrome, and directory-tree nav are
all pure CSS/HTML — no images, so nothing breaks if you fork this and
strip out the retro theme entirely later.

## Notes on the "visitor counter"

The counter in the sidebar reads/writes `localStorage`, so it only
counts visits on that one browser — an honest nod to old webring
counters rather than a real analytics tool. If you want a real shared
counter later, a free option is a Cloudflare Worker + KV, or a service
like GoatCounter.
