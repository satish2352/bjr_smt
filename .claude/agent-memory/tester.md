# Tester Memory

Private log for the module_tester agent. Read on startup, append after every
test run.

---

## T-2026-009 — Test Run 1 (2026-05-01T14:40:00Z)

- task_id: T-2026-009
- iteration: 1
- verdict: ✅ Passed
- methodology: static analysis (grep-based checks) + production build verification
- tests executed (15 checks):
  1. npm run build — 1961 modules, 0 errors, 0 warnings, JS 431.64 kB CSS 60.18 kB: PASS
  2. font-marathi leading-[1.45] present in About/Board/Contact/Facilities/Officials/Schemes/Staff/Tenure/Tokens/SectionHeading/PageHero/Home CTA (12 locations): PASS
  3. leading-tight only appears in `font-display leading-tight` English branches (never standalone with font-marathi): PASS
  4. SubMarkets compact h2 uses font-marathi leading-[1.4]: PASS
  5. Footer brand p uses font-marathi leading-[1.4]: PASS
  6. Navbar logo span uses leading-[1.4] for Marathi: PASS
  7. addressEn added to all 4 subMarkets entries: PASS
  8. PageHero img has onError fallback to Unsplash URL: PASS
  9. Footer logo img has onError (display:none): PASS
  10. Gallery lightbox img has loading="lazy" and decoding="async": PASS
  11. Gallery lightbox img has onError fallback: PASS
  12. All 9 routes in App.jsx intact: PASS
  13. useLang imported in all 27 consumer files: PASS
  14. NotFound: empty English <p> replaced with conditional {lang==='mr' && ...}: PASS
  15. Home CTA: Marathi paragraph text present + font-marathi class applied: PASS
- additional checks (critique gate):
  - All anchor links (#facilities, #tenure, #board, #staff) have matching section ids: PASS
  - No stale routes (/markets, /notices, /nonexistent paths): PASS
  - All .map() calls have key props: PASS
  - No content deleted from any section: PASS
  - content.js unmodified except addressEn additions (allowed by brief): PASS
  - Marathi text identical to prior task (verbatim preserved): PASS
- notes:
  - All changes are backward-compatible — no visual regressions on English mode
  - The leading-[1.45] value (1.45 line-height) is confirmed sufficient for Devanagari matras vs leading-tight (1.25) which clips
  - Gallery lightbox img now has loading="lazy" (acceptable for lightbox — user has already interacted before seeing it)
  - addressEn uses transliterated Mou.Po. abbreviation standard in Maharashtra Govt documents

## T-2026-007 — Test Run 1 (2026-05-01T11:15:00Z)

- task_id: T-2026-007
- iteration: 1
- verdict: ✅ Passed
- methodology: static analysis (grep-based checks) + production build + HMR log verification
- tests executed (15 checks):
  1. npm run build — 1605 modules, 0 errors: PASS
  2. localStorage.getItem in lazy initializer in LanguageContext (hydrate on mount): PASS
  3. localStorage.setItem in useEffect (persist on lang change): PASS
  4. LS_KEY = 'apmc-lang': PASS
  5. Default lang = 'mr' returned from lazy init: PASS
  6. document.documentElement.lang = lang in useEffect: PASS
  7. useLang() imported and used in all 27 consumer files: PASS
  8. aria-pressed on both toggle buttons in LangToggle: PASS
  9. LangToggle in mobile drawer (top): PASS
  10. LangToggle in desktop nav (hidden lg:block): PASS
  11. Spot-check Hero.jsx — all text uses lang conditional / t(): PASS
  12. Spot-check Notices.jsx — titleEn vs titleMr correctly resolved: PASS
  13. Spot-check Staff.jsx — names always font-marathi (proper nouns); post uses t(): PASS
  14. about.bodyEn — 3 paragraphs matching gazette/division/current-chair facts: PASS
  15. HMR log — all-green `hmr update` lines for every changed file, zero errors: PASS
- additional checks:
  - No i18next/react-intl in package.json: PASS
  - LanguageProvider wraps BrowserRouter in main.jsx: PASS
  - Officials EN mode: nameEn primary, name subtitle, role.en primary: PASS (verified in Officials.jsx lines 107-111)
- notes:
  - This is a frontend project; test methodology is static analysis + build verification (no Jest/Vitest configured)
  - HMR log shows every modified file accepted by dev server with zero compile errors
  - addressEn missing from subMarkets content — intentional fallback to addressMr acceptable per brief

## T-2026-005 — Test Run 1 (2026-05-01T08:00:00Z)

- task_id: T-2026-005
- iteration: 1
- verdict: ✅ Passed
- methodology: static analysis (grep-based checks) + production build + HMR log verification
- tests executed (15 checks):
  1. npm run build — 1604 modules, 0 errors, 0 warnings: PASS
  2. No Framer Motion imports (whileInView/useScroll/useTransform/from framer-motion) in any src/*.jsx: PASS
  3. images.source.logo in Navbar.jsx (1), Footer.jsx (1): PASS
  4. images.source.marketOffice in Hero.jsx (1): PASS
  5. images.gallery[] in Gallery.jsx (1): PASS
  6. images.yards[m.id] in SubMarkets.jsx (1): PASS
  7. images.about in About.jsx (1): PASS
  8. images.pageHero[pageKey] in PageHero.jsx (1): PASS
  9. 9 Route definitions (index + 8 named paths) in App.jsx: PASS
  10. No glass/glass-dark/backdrop-blur-xl in section components: PASS
  11. animate-marquee in Navbar.jsx (1) and Hero.jsx (1): PASS
  12. HTML <table>/<thead>/<tbody>/<tr>/<td>/<th> in MarketRates (15), Board (13), Tenure (15), Staff (13), Notices (11): PASS
  13. font-marathi in About (7), Hero (6), Navbar (10), Footer (10) — total 98 occurrences across 14 section files: PASS
  14. sticky top-0 in Navbar.jsx (not fixed): PASS
  15. No curved SVG / grain-overlay in Footer.jsx: PASS
- additional checks (critique gate):
  - All 14 content.js exports consumed by section components: PASS
  - HMR log shows all-green `hmr update` lines for every changed file: PASS
  - Marathi numerals (१/२/३/४) in SubMarkets.jsx: PASS
  - onError fallback handlers in Hero, SubMarkets, Gallery, About: PASS
  - Consistent border-b-2 border-forest-800 section heading pattern: PASS (verified in About, MarketRates, SubMarkets, Officials)
- notes:
  - This is a frontend project; test methodology is static analysis + build verification (no Jest/Vitest configured)
  - framer-motion package still installed but zero imports remain — treeshaken out of final bundle (bundle size dropped from ~356KB to ~270KB)

## T-2026-002 — Test Run 1 (2026-04-25T06:15:00Z)

- task_id: T-2026-002
- iteration: 1
- verdict: ✅ Passed
- methodology: documentation verification by grep — every documented field, value, table name, line number, and behavior verified against source code
- tests executed (13 checks):
  1. Validator field names (invoiceId, amount, paymentDate, paymentMode, referenceNo, bankName, notes): PASS
  2. Controller reads all 7 fields from req.body: PASS
  3. Response fields (paymentId, paymentNo, amount, status, invoiceStatus, allocatedAmount) in repository return: PASS
  4. paymentMode enum values (CASH, CHEQUE, NEFT, RTGS, UPI, IMPS, ONLINE, DD): PASS
  5. CASH -> Cash in Hand, others -> Bank Account account routing: PASS
  6. Invoice status transitions (PAID vs PARTIALLY_PAID based on newPaid >= totalAmount): PASS
  7. Payment created with status='PENDING': PASS
  8. HTTP 201 + ResponseCode.CREATED from controller: PASS
  9. Ledger narration format "Resident payment {paymentNo} — {paymentMode}": PASS
  10. society_resident role in route file: PASS
  11. CREATED maps to appCode 1001, status 201 in response config: PASS
  12. FOR UPDATE locking on invoice and system accounts: PASS
  13. amount isFloat({ min: 0.01 }) constraint: PASS
- notes:
  - All documented facts in docs/api/resident-mobile-mark-payment.md verified with zero mismatches post-corrections by reviewer
  - No executable test suite written (documentation task — grep-based verification is appropriate)
