# Class 1: HTML, CSS & Tailwind (instructor kit)

Code for every coding slide in the Class 1 deck. Each file starts with a comment naming the slide it goes with.

```
class-1-portfolio/
├── .vscode/              VS Code settings + recommended extensions
├── 00-demos/             short demos for the concept slides (11–29)
├── 01-html/              end state of live build 1 (slide 16)
├── 02-css/               end state of live build 2 (slide 24)
└── 03-tailwind/          end state of live build 3 (slide 30)
```

---

## 1. VS Code setup (do this before class)

### Install
1. **VS Code**: https://code.visualstudio.com
2. **Google Chrome** (for DevTools)
3. Open this folder in VS Code: **File → Open Folder… → class-1-portfolio**
4. VS Code will ask *"Do you want to install the recommended extensions?"* → **Install**.
   Or install them by hand from the Extensions panel (Ctrl+Shift+X / Cmd+Shift+X):

| Extension | Why |
|---|---|
| Live Server (Ritwick Dey) | Opens the page and reloads on every save |
| Prettier (Prettier) | Formats code on save |
| Tailwind CSS IntelliSense (Tailwind Labs) | Autocomplete and hover previews for Tailwind classes |
| Auto Rename Tag (Jun Han) | Renaming an opening tag also renames the closing tag |

### Settings
`.vscode/settings.json` applies these automatically when you open the folder:
- Font size 18 (readable on a projector / screen share), terminal 16
- Format on save with Prettier, auto save, word wrap on, minimap off
- Emmet on Tab (`!` + Tab gives the HTML skeleton)

### Screen-share checklist
- [ ] Zoom VS Code to taste: Ctrl/Cmd + `=` / `-`
- [ ] Close the sidebar when typing: Ctrl/Cmd + B
- [ ] Put VS Code and Chrome side by side (Live Server reloads instantly)
- [ ] Turn off notifications (Slack, mail) on the machine you're sharing
- [ ] Test the Tailwind CDN loads (needs internet)

### Shortcuts to show students
| Action | Windows / Linux | Mac |
|---|---|---|
| HTML skeleton | `!` then Tab | `!` then Tab |
| Open with Live Server | Right-click file → Open with Live Server, or Alt+L Alt+O | Cmd+L Cmd+O |
| Comment a line | Ctrl + / | Cmd + / |
| Duplicate line | Shift+Alt+↓ | Shift+Option+↓ |
| Multi-cursor | Alt + click | Option + click |
| Open DevTools | Ctrl+Shift+I or F12 | Cmd+Option+I |
| Device toolbar (mobile view) | Ctrl+Shift+M (in DevTools) | Cmd+Shift+M |

### Emmet shortcuts worth showing
```
!                      → full HTML skeleton
ul>li*3                → <ul> with 3 <li>
section#about.hero     → <section id="about" class="hero">
article.card*3>h3+p+a  → 3 cards, each with h3, p, a
```

---

## 2. Slide → file map

| Slide | Topic | File |
|---|---|---|
| 8 | Toolkit / DevTools | open any site, Network tab |
| 11 | Page skeleton | `00-demos/11-skeleton.html` |
| 12, 13, 15 | Semantic tags, content tags, accessibility | `00-demos/12-15-semantic-and-content-tags.html` |
| 14 | Forms | `00-demos/14-form.html` |
| **16** | **Live build: portfolio structure** | **`01-html/index.html`** |
| 19, 21 | Selectors, specificity, units, colors | `00-demos/19-21-selectors-units-colors.html` |
| 20 | Box model | `00-demos/20-box-model.html` |
| 22, 23 | Flexbox, justify-content | `00-demos/22-23-flexbox.html` |
| **24** | **Live build: style with CSS** | **`02-css/index.html` + `02-css/style.css`** |
| 26–29 | Tailwind: why, setup, utilities, responsive | `00-demos/26-29-tailwind-basics.html` |
| **30** | **Live build: rebuild in Tailwind** | **`03-tailwind/index.html`** |
| 31 | Quiz answers | in the slide's speaker notes; Q2 is also shown in `20-box-model.html` |

---

## 3. How to run the live builds

Each live-build folder is the **finished** version. To code along in class:

1. Create an empty folder `my-portfolio` and open it in VS Code (keep this kit open in a second window as your reference).
2. **Slide 16:** new `index.html`, `!` + Tab, then type the structure from `01-html/index.html` section by section: header → about → projects → contact → footer. Copy `avatar.svg` in, or use any photo.
3. **Slide 24:** add the class names from `02-css/index.html`, create `style.css`, and work through it top to bottom. It is split into the same 5 steps as the slide checklist (reset → nav → hero → cards → form).
4. **Slide 30:** copy `index.html` to `tailwind.html`, remove the `<link>` to `style.css`, add the CDN `<script>`, and add classes in the slide's checklist order. Finish by toggling the DevTools device toolbar to show the cards stacking below 768px.

**If you fall behind:** copy the next section from the finished file and explain it instead of typing it.

**Homework reference:** the dark footer is already in `02-css` and `03-tailwind`. Don't show it in class if you want students to build it themselves.
