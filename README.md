# United Othaim — corporate website

Angular 21 (standalone, signals, zoneless) · Arabic first, English second · no CSS framework.

```powershell
npm install
npm start                    # http://localhost:4200
npm run build                # production build in dist/
npm run build:github-pages   # build for https://<user>.github.io/UnitedOthaim/
```

## Where things live

```
src/
├─ styles/
│  ├─ tokens.css          ← colors, fonts, sizes. Change the look here.
│  ├─ base.css            ← resets and element defaults
│  └─ components.css      ← shared pieces: .container, .section, .btn, .photo
├─ assets/
│  ├─ i18n/ar.json, en.json  ← every interface text, in both languages
│  └─ images/                ← photos, client logos, team photos
└─ app/
   ├─ data/               ← content you will edit most
   │  ├─ company.ts       ← phone, email, address, figures, leaders, client logo count
   │  └─ sectors/         ← one file per sector (text, services, projects, clients)
   ├─ core/
   │  ├─ i18n/            ← language service + pipes: t, loc, num
   │  └─ models/          ← content types
   ├─ layout/             ← header, footer, nav links
   ├─ shared/icon/        ← line icons (add new ones by name)
   └─ pages/
      ├─ home/            ← home page; each section in sections/<name>/
      └─ sector/          ← /sectors/:id page, driven by data/sectors
```

## Common edits

| To change… | Edit |
|---|---|
| Brand colors or fonts | `src/styles/tokens.css` |
| A heading or button text | `src/assets/i18n/ar.json` and `en.json` |
| Phone, email, address, figures, leaders | `src/app/data/company.ts` |
| A sector's text, services or projects | `src/app/data/sectors/<sector>.ts` |
| Add a sector | Create `data/sectors/<id>.ts`, then add it to `data/sectors/index.ts` |
| Order of home page sections | `src/app/pages/home/home.page.ts` and `floors.ts` |
| Default language | `DEFAULT_LANGUAGE` in `src/app/core/i18n/i18n.service.ts` |

### Text in templates

- `{{ 'home.hero.title' | t }}`: text from the i18n JSON files
- `{{ sector.name | loc }}`: a `{ en, ar }` value from the data files
- `{{ 2024 | num }}`: Arabic-Indic digits in Arabic

### RTL in component styles

Inside a component's CSS, write `:host-context([dir='rtl']) .thing { … }`, not `[dir='rtl'] .thing`.
Angular scopes component styles, so the plain form never matches. Prefer logical properties
(`margin-inline-start`, `inset-inline-end`) so most rules work in both directions without overrides.
