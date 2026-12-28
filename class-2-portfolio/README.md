# Class 2 · Page structure, CSS & Tailwind: class demos

Everything follows the Notes 2 deck: Part 0 (page structure) is slides 1–17, Part 1 (CSS) is slides 18–32, Part 2 (Tailwind) is slides 33–41.

## Before class (2 minutes)
1. Unzip, then in VS Code: **File → Open Folder → class-2-portfolio** (open this folder itself, so the screen-share settings load: big font, no minimap, auto-save).
2. Right-click `index.html` → **Open with Live Server**. It links to every demo.
3. Tailwind demos need internet (Tailwind loads from a script).

## One folder = one step
Each folder shows the code **exactly as it is at that step**: nothing from later steps, so students never see what comes next.

| Folder | What it shows |
|---|---|
| `01-semantic-layout` | header, nav, main, section, article, footer |
| `02-div-span-id-class` | div vs span, id vs class, title tooltip |
| `04-portfolio-starter` | portfolio starter HTML, photo in `images/me.jpg` |
| `05-adding-css` | `style.css` next to `index.html`, linked with `<link>`; one rule |
| `06-selectors` | tag, class, id selectors |
| `07-first-stylesheet` | body + .card + .card h2 |
| `08-box-model` | box-sizing, width, padding, border, margin |
| `09-navbar` | Flexbox navbar |
| `10-responsive` | one media query |
| `11-practice-answer` | model answer. **Open only after the practice** |
| `12-tailwind-setup` | script tag, first Tailwind classes |
| `13-tailwind-card` | the card in Tailwind |
| `14-tailwind-prefixes` | `md:` and `hover:` |
| `15-final-portfolio` | the finished portfolio site: the starter from 04, styled with only today's CSS. **Show at the end** |

Each CSS folder (07 to 11) carries over the code from the folder before it, so you can open any folder on its own.

## Screen-share tips
- Split the screen: VS Code on the left, browser on the right.
- Zoom quickly: **Ctrl + =** / **Ctrl + -** in VS Code, **Ctrl + +** in the browser.
- Responsive demo: in the browser press **Ctrl + Shift + M** (device toolbar) and drag the width below 600px (media query) or past 768px (`md:` prefix).
- Note: auto-save is on in this folder, so the page updates as you type. If you teach the "unsaved dot" check, show it in another folder.
