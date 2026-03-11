# FSSM — University Catalog Website

A polished, production-ready university course catalog for the **Faculté des Sciences Semlalia** (Université Cadi Ayyad, Marrakech).

---

## 📁 Project Structure

```
university-catalog/
├── index.html          ← Main HTML page
├── css/
│   └── style.css       ← All styles (variables, layout, components, responsive)
├── js/
│   └── main.js         ← Filter & search logic
└── README.md           ← This file
```

---

## 🚀 How to Run

No build tools needed. Just open `index.html` in your browser:

```bash
# Option 1 — Direct open
open index.html

# Option 2 — Local dev server (recommended)
npx serve .
# or
python3 -m http.server 3000
```

---

## 🎨 Design Tokens (CSS Variables)

Edit these in `css/style.css` to rebrand instantly:

| Variable       | Value       | Usage                   |
|----------------|-------------|-------------------------|
| `--green`      | `#1a6b3c`   | Primary brand color     |
| `--green-dk`   | `#124d2b`   | Dark green (footer, CTA)|
| `--green-lt`   | `#e8f5ee`   | Light green backgrounds |
| `--gold`       | `#c8953a`   | Accent / highlights     |
| `--bg`         | `#f7f4ef`   | Page background         |
| `--radius`     | `14px`      | Card border radius      |

---

## 🧩 Page Sections

| Section        | Description                                         |
|----------------|-----------------------------------------------------|
| **Topbar**     | Institution name + quick links                      |
| **Header**     | Sticky — logo, nav, CTA button                      |
| **Hero**       | Gradient banner with search bar + stat counters     |
| **Filter Tabs**| Sticky department filter pills                      |
| **Card Grid**  | Responsive auto-fill grid of department cards       |
| **Category Bar**| Dark green bar with resource quick links           |
| **Footer**     | Brand + 3 link columns + copyright bar             |

---

## 💻 JavaScript Functions

### `setFilter(filiere, btn)`
Filters cards by department code and updates the active tab.

```js
// Triggered by tab button click
setFilter('smi', this)  // shows only Informatique cards
setFilter('all', this)  // shows all cards
```

### `filterCards()`
Live search — called on every keystroke. Matches against full card text content.

```js
// Triggered by the search input's oninput event
filterCards()
```

### `updateCount(count, isSearch)`
Updates the counter label (e.g., "3 filières disponibles").

---

## 🗂️ Department Codes

| Code  | Filière              | Emoji |
|-------|----------------------|-------|
| `smp` | Physique             | ⚛️    |
| `smc` | Chimie               | 🧪    |
| `sma` | Mathématiques        | 📐    |
| `smi` | Informatique         | 💻    |
| `svi` | Biologie             | 🌿    |
| `stu` | Géologie             | 🪨    |

---

## ➕ How to Add a New Department Card

1. Copy an existing `<div class="card" data-filiere="...">` block in `index.html`
2. Set `data-filiere` to your new department code (e.g. `data-filiere="sti"`)
3. Update the icon, title, subtitle, and semester links
4. Add a matching tab button in the `.tabs-inner` section:
   ```html
   <button class="tab-btn" onclick="setFilter('sti', this)">🔧 Technologie</button>
   ```

---

## 📱 Responsive Breakpoints

| Breakpoint   | Changes                                  |
|--------------|------------------------------------------|
| `≤ 960px`    | Footer switches to 2-column layout       |
| `≤ 720px`    | Nav hidden, hero and grid padding reduced|
| `≤ 480px`    | Footer switches to 1-column layout       |

---

## 🔗 External Dependencies

Only one — Google Fonts (loaded via CDN in `index.html`):

```html
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;900&family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet" />
```

No npm, no build step, no frameworks.

---

© 2024 FSSM — Faculté des Sciences Semlalia, Marrakech
