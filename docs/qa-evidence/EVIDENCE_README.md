# Browser QA Evidence Archive — Apex Learning Academy

**Baseline Reference:** `v0.1.0-baseline` (`5d3b87ba34db3f08133328ba99cca72886bc87c4`)  
**Source Audit Report:** [INITIAL_QA_REPORT.md](../INITIAL_QA_REPORT.md)  
**Bug Register:** [BUG_TRACKING.md](../BUG_TRACKING.md)

---

## 1. Testing Environment & Timestamp

- **Original Testing Date/Time (Verifiable):** `2026-12-03T23:09:13.817Z` (`2026-12-04 04:39:13 +05:30` local time, recorded in `lighthouse-report.json` `fetchTime`; artifact timestamps span `2026-12-04 04:25:26` to `04:40:46 +05:30`).
- **Target URL:** `http://localhost:5173/#top`
- **Browser & Platform (Verifiable):** `Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36` (automated via Chrome DevTools MCP).
- **Tested Viewport Dimensions:**
  - `1920x1080` (Desktop)
  - `1366x768` (Laptop)
  - `768x1024` (Tablet)
  - `390x844` (Mobile)
  - `360x800` (Small Mobile)
- **Lighthouse Accessibility Score:** `93` / `100`

---

## 2. Preserved Screenshots

### Desktop & Laptop (`screenshots/desktop/`)
| File | Viewport | Size | Description |
|---|---|---|---|
| [desktop-1920x1080-hero.png](./screenshots/desktop/desktop-1920x1080-hero.png) | `1920x1080` | 802,385 bytes (~784 KB) | Desktop Hero section showing editorial typography, metrics bar, and Interactive Batch Preview card. |
| [desktop-1920x1080-full-page.png](./screenshots/desktop/desktop-1920x1080-full-page.png) | `1920x1080` | 2,245,637 bytes (~2.14 MB) | Full-page desktop capture across Hero, Programs, Methodology, Faculty, Testimonials, Admissions, and Footer. |
| [desktop-1920x1080-keyboard-focus.png](./screenshots/desktop/desktop-1920x1080-keyboard-focus.png) | `1920x1080` | 799,365 bytes (~781 KB) | Desktop capture demonstrating `:focus-visible` keyboard focus ring behavior. |
| [laptop-1366x768-admissions-form.png](./screenshots/desktop/laptop-1366x768-admissions-form.png) | `1366x768` | 202,094 bytes (~197 KB) | Laptop viewport showing the Admission Enquiry Form and Admissions Process guide. |

### Tablet (`screenshots/tablet/`)
| File | Viewport | Size | Description |
|---|---|---|---|
| [tablet-768x1024-full-page.png](./screenshots/tablet/tablet-768x1024-full-page.png) | `768x1024` | 2,007,412 bytes (~1.91 MB) | Full-page tablet capture verifying 2-column Programs/Faculty grids, hamburger header, and zero horizontal overflow. |

### Mobile (`screenshots/mobile/`)
| File | Viewport | Size | Description |
|---|---|---|---|
| [mobile-390x844-full-page.png](./screenshots/mobile/mobile-390x844-full-page.png) | `390x844` | 1,954,319 bytes (~1.86 MB) | Full-page mobile capture verifying single-column responsive stacking and zero horizontal overflow. |
| [mobile-390x844-nav-drawer.png](./screenshots/mobile/mobile-390x844-nav-drawer.png) | `390x844` | 411,960 bytes (~402 KB) | Mobile viewport with the responsive navigation drawer expanded. |
| [mobile-360x800-hero.png](./screenshots/mobile/mobile-360x800-hero.png) | `360x800` | 428,189 bytes (~418 KB) | Small mobile viewport verifying Hero heading, CTAs, and 2x2 metrics grid wrapping without clipping. |

---

## 3. Preserved Lighthouse Reports (`lighthouse/`)

| File | Size | Description |
|---|---|---|
| [lighthouse-report.json](./lighthouse/lighthouse-report.json) | 167,899 bytes (~164 KB) | Raw Lighthouse audit JSON (Accessibility score: `93`). |
| [lighthouse-report.html](./lighthouse/lighthouse-report.html) | 307,141 bytes (~300 KB) | Rendered Lighthouse HTML report detailing accessibility audits and affected DOM nodes. |

---

## 4. Browser QA Recordings (`recordings/`)

| File | Size | Status | Description |
|---|---|---|---|
| [recording.mp4](./recordings/recording.mp4) | 1,221,918 bytes (~1.17 MB) | Preserved in Git | Initial browser QA interaction session recording. |
| `recording_2.mp4` | 24,199,442 bytes (~23.1 MB) | **Excluded from Git (size)** | Extended browser QA recording (excluded to avoid committing a >23 MB binary blob into Git history). |
| [recording_3.mp4](./recordings/recording_3.mp4) | 134,852 bytes (~132 KB) | Preserved in Git | Short browser QA verification segment recording. |

**Recommended Storage Alternatives for `recording_2.mp4`:**
1. Attach as a release asset on a GitHub Release tagged `v0.1.0-baseline`.
2. Track via **Git LFS** (`git lfs track "*.mp4"`) if binary video history is required in-repo.
3. Host in external cloud/object storage and link from this README.

---

## 5. Missing or Inaccessible Evidence

- All 13 original artifact paths documented in `INITIAL_QA_REPORT.md` were located on disk.
- `recording_2.mp4` was intentionally omitted from the Git repository due to its ~23.1 MB file size (see Section 4).
- No separate standalone screenshots exist for individual modal-open or form-error states beyond the 8 captured screenshots and the preserved `.mp4` recordings.

---

## 6. Relationship to Documented Bugs (`BUG-001` – `BUG-009`)

| Bug ID | Supporting Evidence |
|---|---|
| `BUG-001` | Recorded during interactive QA flow (`recording.mp4` / `recording_2.mp4`); form layout captured in [laptop-1366x768-admissions-form.png](./screenshots/desktop/laptop-1366x768-admissions-form.png). |
| `BUG-002` | Hero `"Interactive Batch Preview"` card and `"Request Seat & Syllabus"` CTA visible in [desktop-1920x1080-hero.png](./screenshots/desktop/desktop-1920x1080-hero.png) and [mobile-360x800-hero.png](./screenshots/mobile/mobile-360x800-hero.png). |
| `BUG-003` | Documented in [lighthouse-report.json](./lighthouse/lighthouse-report.json) and [lighthouse-report.html](./lighthouse/lighthouse-report.html) (`color-contrast`, 20 nodes); visible across [desktop-1920x1080-hero.png](./screenshots/desktop/desktop-1920x1080-hero.png) and [desktop-1920x1080-full-page.png](./screenshots/desktop/desktop-1920x1080-full-page.png). |
| `BUG-004` | Observed in browser console/network inspection during QA session (`recording.mp4`). |
| `BUG-005` | Observed in Chrome DevTools Issues panel on the Admission Form shown in [laptop-1366x768-admissions-form.png](./screenshots/desktop/laptop-1366x768-admissions-form.png). |
| `BUG-006` | Observed during keyboard navigation & modal testing (`desktop-1920x1080-keyboard-focus.png`, `recording_2.mp4`). |
| `BUG-007` | Documented in [lighthouse-report.json](./lighthouse/lighthouse-report.json) (`label-content-name-mismatch`, 2 brand links); visible in header/footer of [desktop-1920x1080-full-page.png](./screenshots/desktop/desktop-1920x1080-full-page.png). |
| `BUG-008` | Documented in [lighthouse-report.json](./lighthouse/lighthouse-report.json) (`target-size`, 4 `.carousel-dot` nodes); visible in testimonials section of [desktop-1920x1080-full-page.png](./screenshots/desktop/desktop-1920x1080-full-page.png). |
| `BUG-009` | Verified during Hero cohort tab switching (`recording.mp4` / `recording_2.mp4`). |
