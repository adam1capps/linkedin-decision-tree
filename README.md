# LinkedIn Outreach Ladder

A single-page decision tree for the LinkedIn client acquisition sequence, with the
source scripts and editable blanks for rewriting them in your own voice.

Deployed to **linkedin.re-dry.com** via Netlify (project `redry-li-outreach`).

## What is in here

```
index.html          the whole page: masthead, SVG tree, step cards, tables
assets/styles.css   design tokens and layout
assets/app.js       localStorage for the editable blanks, copy buttons
netlify.toml        publish the repo root, no build step
```

No framework, no build, no dependencies. Open `index.html` in a browser and it works.

## Local preview

```
python3 -m http.server 8000
```

Then open http://localhost:8000. Use a server rather than opening the file directly,
since the CSS and JS are referenced with absolute paths.

## Deploying

Netlify builds on every push to `main`. There is no build command, so a push is a deploy.

## Editing the content

Everything is in `index.html`. The step cards follow one repeating shape:

```html
<article class="card">
  <div class="card-head">   tag + title
  <div class="meta">        trigger, timing, source page
  <div class="card-body">   script block, notes, editable blank
</article>
```

The tree itself is hand-authored inline SVG near the top of `index.html`. Coordinates
are on a 960x640 viewBox. Boxes are white fills with colored strokes, which is
deliberate: color carries meaning on the borders and the text, never as a fill
behind text.

## Design constraints

- Light backgrounds only. No dark surfaces anywhere, including badges and cards.
- Color is semantic: pine green for the same-day branch, amber for the 30-day branch,
  brick for declines. Not decoration.
- Single theme on purpose. Every color is painted explicitly so the page holds
  regardless of the viewer's OS theme.

## Source

Content is extracted from *The Ultimate LinkedIn Branding Playbook* (#samsales /
#samshorts), pages 23 to 30. Page 35 of that document limits it to the purchaser's
own use, which is why this site sits behind a password. The final section of the page
lists the additions that are not from the playbook.
