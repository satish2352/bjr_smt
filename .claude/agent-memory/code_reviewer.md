# Code Reviewer Memory

Private log for the code_reviewer agent. Read on startup, append after every
review.

---

## T-2026-009 — Review 1 (2026-05-01T14:35:00Z)

- task_id: T-2026-009
- iteration: 1
- verdict: ✅ Approved
- verified_requirements:
  - leading-tight → leading-[1.45] on all font-marathi h2/h1 headings: ✅ (About, Board, Contact, Facilities, Officials, Schemes, Staff, Tenure, Tokens, SectionHeading, PageHero, Home CTA — 11 files)
  - leading-tight → leading-[1.4] on Navbar logo span and Footer brand name: ✅ (correctly conditional)
  - SubMarkets compact h2 already had leading-[1.4] from prior implementation: ✅
  - Gallery bento tiles already had leading-[1.5] from prior implementation: ✅
  - Gallery lightbox img: added loading="lazy" decoding="async": ✅
  - PageHero banner img: added onError with Unsplash fallback: ✅
  - Footer logo img: added onError with display:none fallback: ✅
  - subMarkets addressEn added for all 4 entries: ✅ (Nandgaon/Bolthan/Nyaydongri/Vehelgaon)
  - NotFound empty English paragraph removed (conditional render in MR mode only): ✅
  - Home CTA paragraph: proper Marathi text added + font-marathi class: ✅
  - All routes match App.jsx (/, /about, /organization, /schemes, /rates, /gallery, /tokens, /contact, *): ✅
  - Anchor links #facilities, #tenure, #board, #staff match section id attributes: ✅
  - No leading-tight remains on any element that renders font-marathi: ✅
  - No stale routes (/markets, /notices): ✅
  - Key props on all .map() calls: ✅ (index-based keys acceptable for static non-reordering lists)
  - content.js unchanged except addressEn additions (allowed by task brief): ✅
  - Build: 1961 modules, 0 errors, 0 warnings, JS 431.64 kB CSS 60.18 kB: ✅
  - No new dependencies: ✅
  - No content deleted: ✅
- known_acceptable_patterns:
  - tokenYards href="#" — these are placeholder login-portal links (no external URL yet) — acceptable
  - Staff names always font-marathi — Marathi proper nouns — established precedent
  - Index-based key={i} in static sorted lists — acceptable (no reorder/insert)
- precedents_updated:
  - Marathi headings must always use leading-[1.45] minimum (not leading-tight)
  - All <img> tags must have: alt + loading + decoding + onError (PageHero/Footer logo now compliant)

## T-2026-007 — Review 1 (2026-05-01T11:00:00Z)

- task_id: T-2026-007
- iteration: 1
- verdict: ✅ Approved
- verified_requirements:
  - useLang imported in all 27 consumer files (28 total including context itself): ✅
  - No leftover dual `{x.mr}` + `{x.en}` render patterns in any section/page: ✅
  - localStorage hydration (lazy initializer), persist (useEffect), document.documentElement.lang side-effect: ✅
  - font-marathi gated on `lang === 'mr'` for all dynamic content: ✅ (exceptions: staff names, board names, village names — Marathi proper nouns kept font-marathi always, acceptable per brief)
  - about.bodyEn: 3 paragraphs added to content.js, About.jsx switches on lang: ✅
  - LanguageProvider wraps BrowserRouter in main.jsx: ✅
  - LangToggle: two buttons, aria-pressed on each, active=bg-forest-800 text-white, inactive=subtle border, desktop+mobile drawer: ✅
  - Officials EN mode: nameEn primary, name (Marathi) subtitle, role.en primary, role.mr subtitle: ✅
  - No new deps (no i18next/react-intl): ✅
  - Build: 1605 modules, 0 errors, 0 warnings: ✅
  - t() helper handles {mr,en} objects, plain strings, null/undefined: ✅
  - navigation items use t(item) for language resolution: ✅
- known_acceptable_gaps:
  - subMarkets.addressEn not in content.js — EN mode falls back to addressMr (brief accepts this)
  - UI chrome strings (Govt. of Maharashtra ↗, MSAMB ↗, Subscribe, By submitting..., Admin tag in Tenure) left in English in both modes — per brief
  - font-marathi always on मराठी toggle label (intentional — Marathi script always needs font)
- precedents updated:
  - React Context + useLang() hook pattern established for i18n in this project; no external i18n library
  - font-marathi permanently applied to Marathi proper nouns (names/villages) is acceptable

## T-2026-005 — Review 1 (2026-05-01T07:30:00Z)

- task_id: T-2026-005
- iteration: 1
- verdict: ✅ Approved (with two inline fixes applied)
- inline_fixes:
  1. Hero.jsx: `images.unsplash ? images.unsplash.field : 'https://...'` → `images.unsplash` is not exported from images.js; simplified to direct hardcoded fallback URL
  2. Facilities.jsx + Schemes.jsx: `h-4.5 w-4.5` is not a valid Tailwind v3 class → fixed to `h-5 w-5`
- verified_requirements:
  - Zero Framer Motion whileInView/useScroll/useTransform/AnimatePresence in section components: ✅
  - Zero glass/glass-dark/backdrop-blur-xl in section components: ✅
  - images.source.logo used in Navbar + Footer: ✅
  - images.source.marketOffice used in Hero banner: ✅
  - images.gallery[] used in Gallery section: ✅
  - images.yards[m.id] used in SubMarkets: ✅
  - images.about used in About section: ✅
  - images.pageHero[pageKey] used in PageHero: ✅
  - All 9 React Router routes still wired in App.jsx: ✅
  - HMR log: all-green `hmr update` lines, zero errors: ✅
  - Build: 1604 modules, 0 errors, 0 warnings: ✅
  - Bilingual Marathi font-marathi class used throughout (98 occurrences across 14 files): ✅
  - Traditional table layout for MarketRates (thead/tbody with tr/td): ✅
  - OfficialsBand marquee in Navbar (animate-marquee CSS class from tailwind config): ✅
  - SubMarkets numbered with Marathi numerals (१/२/३/४): ✅
  - Tenure/Board/Staff: plain HTML tables: ✅
  - Accessibility: alt text on images, aria-label on buttons/nav, aria-pressed on tab buttons: ✅
- precedents for this project:
  - animate-marquee is a CSS keyframe (tailwind config), not Framer Motion — acceptable
  - Framer Motion package remains installed (treeshaken) — acceptable, not a blocker

## T-2026-002 — Review 1 (2026-04-25T06:10:00Z)

- task_id: T-2026-002
- iteration: 1
- verdict: ✅ Approved (after two corrections applied inline)
- corrections made during review:
  1. `accounts_chart_of_accounts` was incorrect — actual table is `accounts_accounts` (from `@Entity({ name: "accounts_accounts" })` in account.entity.ts) — corrected in doc
  2. HTTP status for `VALIDATION_ERROR` was documented as 422 — actual `validate-request.middleware.ts` calls `res.status(400)` — corrected in doc
- precedents set:
  - `VALIDATION_ERROR` response code always uses HTTP 400 in this project (validate-request middleware hardcodes it)
  - `TOO_MANY_REQUESTS` response code exists in ResponseCode enum but has no entry in ResponseConfigMap; the rate-limit handler constructs the 429 JSON directly (same finding as T-2026-001)
- all other documented facts verified:
  - URL /api/app-resident/payment/create: confirmed (mainRoutes.ts line 201)
  - rate limiter: appRateLimiter 100 req/min at line 140: confirmed
  - auth: authenticateAppUser(['society_resident']): confirmed (routes file line 15)
  - validator fields (invoiceId, amount, paymentDate, paymentMode, referenceNo, bankName, notes): all confirmed against createPaymentValidator lines 37-63
  - controller at line 52, service at line 31, repository at line 59: all confirmed
  - DB tables accounts_payments, accounts_payment_allocations, accounts_invoices: confirmed by SQL in repository
  - accounts_ledger_entries: confirmed by @Entity decorator in ledgerentry.entity.ts
  - double-entry debit/credit logic (Cash/Bank debit, Maintenance Receivable credit): confirmed in repository lines 154-206
  - paymentNo format RES-PAY-{date}-{base36}: confirmed (repository lines 38-41)
  - payment status = PENDING: confirmed (repository SQL line 115)
  - response returns paymentId, paymentNo, amount, status, invoiceStatus, allocatedAmount: confirmed (repository lines 210-217)
  - invoiceStatus logic PAID vs PARTIALLY_PAID: confirmed (repository lines 143-144)
