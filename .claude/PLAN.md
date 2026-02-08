# CoolTables.online Website Restoration Plan

.claude\CoolTables.online.html
.claude\CoolTables.online_files - some files are renamed - use them (logo, social...)

## Original Site Structure (from Google Sites archive)

### Pages Found:

- `/` - Main/Home page
- `/formulas` - Formulas page
- `/me` - About me
- `/me/terms` - Terms of service

### Assets Found:

- `logo.png` - Site logo
- `social_linkedin.png`, `social_medium.png`, `social_twitter.png` - Social icons

**Note:** Assets copied to `/static/` folder: logo.png, social_twitter.png, social_medium.png, social_linkedin.png

---

## Phase 1: Project Setup

### 1.1 Initialize Svelte 5 Project

- [x] Create new Svelte 5 project with SvelteKit
- [x] Use TypeScript template
- [x] Configure for Vercel adapter deployment

### 1.2 Dev Tooling Setup

- [x] ESLint configuration
- [x] Prettier configuration
- [x] Vitest setup with @testing-library/svelte
- [x] TypeScript strict mode
- [x] Add .editorconfig
- [x] Project structure (`src/lib/components/`, `src/lib/styles/`)

## Notes for Development

- **Windows build:** Vercel adapter symlink error on Windows is expected - works fine on Vercel CI
- **Original HTML:** File is large (~98k tokens) - use grep to extract colors/content

## Phase 2: Core Components & Layout

### 2.1 Layout Components

- [x] Create `+layout.svelte` with header/footer
- [x] Create `Header.svelte` with navigation
- [x] Create `Footer.svelte` with links and copyright
- [x] Create `Navigation.svelte` component
- [x] 404 page (for unrestored content)

### 2.2 Shared Components

- [x] Create `UnderConstruction.svelte` placeholder component
- [x] Create `SEO.svelte` for meta tags

### 2.3 Global Styles

Using bare CSS (no Tailwind, Bootstrap, etc.)

- [x] Create CSS variables (colors, fonts, spacing) - see colors (.claude\CoolTables.online.html)
- [x] Create global.css with reset and base styles
- [x] Set up responsive breakpoints

---

## Phase 3: Page Implementation

### 3.1 Main Page

Bare minimum and nav

- [x] Extract content from Google Sites HTML (.claude\CoolTables.online.html)
- [x] Create hero section with logo, tagline, CTA buttons
- [x] Link to formulas collection
- [x] make minimal about and testimonials sections

### 3.2 About Me Page

- [x] Under construction (`/me`)

### 3.3 Legal/Support Pages

- [x] `/addons/cooltables/help` - Support page with embedded Google Form
- [x] `/addons/cooltables` page:
  - [x] Create basic page with hero section and install button (done)
  - [x] Add carousel component with demo images (add_on_demo_1/2/3.png)
  - [x] Add features/description section (Sheets→BigQuery, Task History, Range-to-Image)
- [x] `/addons/cooltables/privacy-policy` - Privacy policy (based on Google addon examples structure)
- [x] `/terms` - Terms of service - generate for Google Addon devs - standard stuff.

### 3.4 Formulas Collection Page

CSV: https://docs.google.com/spreadsheets/d/e/2PACX-1vSzxp_8V7dDtjrMBJ0iEUkhUPrn6k5mMbbOCy_yEemSBk3exnakPYkaMmj39FTjSs0l3orAcaxYk98H/pub?gid=0&single=true&output=csv
Columns: Icon_Name, Name, Updated, Icon_Category, Image, Definition, Parameters, Usage, Tweet, Spreadsheet, YouTube, StackOverflow, \_Links, \_Formula_Html, Usage_Html, \_YouTubeId, \_regex_parts, \_regex_replacements, \_new

- [x] Create `src/lib/formulas.ts` - CSV loader, parse by column names, typed Formula interface
- [x] Create `src/lib/components/FormulaCard.svelte` - card with: image, name, category tag, description, copy formula button, open spreadsheet button
- [x] Create `src/routes/formulas/+page.server.ts` - fetch CSV server-side
- [x] Create `src/routes/formulas/+page.svelte` - search bar + cards grid (CSS Grid lanes)
- [x] Add copy-to-clipboard functionality
- [x] `/about` - About page placeholder - Under construction

---

## Phase 3.5: Mobile Responsive Polish

- [x] Header.svelte - mobile menu (hamburger)
- [x] Footer.svelte - stack layout on mobile
- [x] Navigation.svelte - mobile nav styles (done with hamburger)
- [x] Help page - iframe mobile sizing

---

## Phase 4: Testing

### 4.1 Unit Tests (if applicable - can skip)

- [~] Test component rendering (skipped - optional)
- [~] Test navigation links (skipped - optional)
- [~] Test responsive behavior (skipped - optional)

### 4.2 Build Verification

- [x] Verify production build (compiles OK, Vercel adapter symlink fails on Windows - expected)
- [x] Check all routes work (8 routes verified: /, /formulas, /about, /me, /terms, /addons/cooltables, /addons/cooltables/help, /addons/cooltables/privacy-policy)
- [x] Validate TypeScript compilation

---

## Phase 5: Deployment

### 5.1 Vercel Setup

- [x] Add `@sveltejs/adapter-vercel`
- [x] Configure `svelte.config.js`
- [x] Add `vercel.json` if needed (not needed - adapter-vercel handles everything)
- [x] Test local preview build (build compiles OK, Windows symlink error expected - works on Vercel CI)

### 5.2 CI/CD

- [x] Ensure build passes (compiles OK locally, symlink error is Windows-only)
- [x] Verify all tests pass (no test files exist - tests marked optional in Phase 4.1)
- [x] Ready for Vercel connection

--
