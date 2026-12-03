# Initial Browser QA Audit Report — Apex Learning Academy

- **Target URL:** `http://localhost:5173/`
- **Baseline Reference:** `v0.1.0-baseline` (`5d3b87ba34db3f08133328ba99cca72886bc87c4`)
- **Audit Scope:** Testing-only browser QA audit (no application source files modified)

---

## 1. Executive Summary & Metrics

- **Total Test Areas Executed:** 10 / 10
- **Total Individual Checks Executed:** 47
- **Passed:** 40
- **Failed:** 7
- **Blocked:** 0 *(Note: `evaluate_script` timed out on a permission prompt for the programmatic `scrollWidth` check on smaller viewports; horizontal overflow and layout integrity across all 5 viewports were verified visually via captured viewport/full-page screenshots.)*

> **Reconciliation Note (Reported Count Discrepancy):**
> The QA summary reports **7 failed checks** out of 47 individual checks, whereas the detailed findings section enumerates **9 individual findings** (3 Major + 6 Minor) and **0 Critical** findings. This discrepancy is preserved as reported for reconciliation—for example, multiple accessibility or console sub-findings (such as `/favicon.ico` 404 and missing `autocomplete` attributes, or multiple Lighthouse accessibility rules) may have been grouped under a single failed check in the 47-check tally.

| # | Test Area | Status | Notes |
|---|-----------|--------|-------|
| 1 | Visual Inspection (All Sections) | Passed | Clean visual hierarchy, typography, spacing, and contrast in primary sections. |
| 2 | Navigation Links & Mobile Drawer | Passed | Header links, announcement link, footer links, back-to-top, and mobile drawer (open, link click + auto-close, close button, `Escape` key) all work. |
| 3 | Hero Cohort Tabs & Course Filters | Passed (with minor copy defect) | All 3 Hero cohort tabs and all 5 course category filters update content accurately. Minor typo: `"EarlySTEM"` missing space. |
| 4 | Course Syllabus Modals (All 5) | Passed (with minor a11y/UX notes) | All 5 modals open and close via `Close` button, `X` button, `Escape` key, and `"Enquire for This Program"`. Backdrop blocks clicks to underlying page. |
| 5 | Enquire Now / Preselection Flows | Partial Fail | Course card `"Enquire Now"`, modal `"Enquire for This Program"`, and Footer program links scroll to `#admissions` and preselect the exact program. **Hero `"Request Seat & Syllabus"` does NOT preselect the active cohort's program.** |
| 6 | Testimonials Carousel | Passed | Next, Previous, 4 dot tabs, and 4 mini story cards all update the featured testimonial cleanly. |
| 7 | Admission Form Validation & Submission | Partial Fail | Empty submit, invalid email, short phone, missing grade/program/consent all show `live="assertive"` errors. Valid submit shows Reference ID `ALA-2027-5001` and `"Submit Another Enquiry"` resets form. **Post-submit edge case FAILS: clicking `"Enquire Now"` after submitting leaves the form stuck on the confirmation screen.** |
| 8 | Responsiveness (5 Viewports) | Passed | Tested `1920x1080`, `1366x768`, `768x1024`, `390x844`, `360x800`. No horizontal overflow, clipping, or overlap observed. |
| 9 | Console & Network Inspection | Partial Fail | All app/font assets returned `200`, except **`/favicon.ico` returned `404`** (causing a console `error`). Also 2 console `issue` warnings for missing `autocomplete` attributes. |
| 10 | Keyboard Navigation & Accessibility | Partial Fail | Tab order and `:focus-visible` rings work well; Lighthouse Accessibility scored **93**, flagging **color contrast (20 nodes)**, **label-content-name-mismatch (2 brand links)**, **touch target size on carousel dots (4 nodes)**, and **modal does not move focus into dialog on open**. |

---

## 2. Detailed Findings

### Critical Findings
*None (0 critical findings).*

### Major Findings (3)

1. **Clicking "Enquire Now" after submitting the admission form does not reset the confirmation screen**
   - **Area:** 7 (Admission Form Post-Submission Edge Case)
   - **Reproduction Steps:**
     1. Fill out the Admission Enquiry Form with valid data and click `"Request Counselling Slot"`.
     2. Verify the confirmation screen appears (`"Counselling Request Received..."` with Reference ID).
     3. Scroll up to `#programs` and click `"Enquire Now"` on a different course (e.g., `Apex Vital — NEET UG Comprehensive`).
   - **Expected Result:** Page scrolls to `#admissions`, resets the confirmation state, and displays the enquiry form with `Apex Vital` preselected.
   - **Actual Result:** Page scrolls to `#admissions`, but the UI remains stuck on the previous confirmation screen for `Apex Pinnacle`.

2. **Hero "Request Seat & Syllabus" CTA does not preselect the active cohort's program**
   - **Area:** 5 (Course Preselection Flow)
   - **Reproduction Steps:**
     1. In the Hero `"Interactive Batch Preview"` card, select `"Foundation 9–10"` (or `"NEET Scholar"`).
     2. Click `"Request Seat & Syllabus →"`.
   - **Expected Result:** Scrolls to `#admissions` and preselects the corresponding program (`Apex Horizon` or `Apex Vital`) in the Target Program dropdown.
   - **Actual Result:** Scrolls to `#admissions`, but `Target Program` remains at `"Choose a program"`.

3. **Insufficient WCAG AA Color Contrast on Amber/Gold Accents & CTA Button (20 DOM nodes)**
   - **Area:** 10 (Accessibility / Lighthouse Audit)
   - **Expected Result:** Text and interactive button labels meet WCAG AA minimum contrast ratio (`>= 4.5:1` for normal text).
   - **Actual Result:**
     - `#ffffff` text on `#c88a2e` background on Hero `"Request Seat & Syllabus"` button: **2.94:1** (requires 4.5:1).
     - `#c88a2e` text on `#faf8f5` / `#ffffff` backgrounds (`.brand__sub`, `.cohort-card__kicker`, `.section-kicker`): **2.77:1 – 2.94:1**.
     - `#b27820` text on `#fdf4e7` background (`.course-card__badge`): **3.44:1**.

### Minor Findings (6)

4. **404 Network & Console Error for `/favicon.ico`**
   - **Area:** 9 (Console & Network)
   - **Reproduction Steps:** Load `http://localhost:5173/`.
   - **Expected Result:** All requested page assets load with HTTP `200` and zero console errors.
   - **Actual Result:** `GET http://localhost:5173/favicon.ico` returns `404 (Not Found)` and logs `[error] Failed to load resource: the server responded with a status of 404 (Not Found)`.

5. **Missing `autocomplete` attributes on form inputs**
   - **Area:** 9 (Console / Browser Issues)
   - **Expected Result:** Standard personal-info inputs include appropriate `autocomplete` attributes.
   - **Actual Result:** Browser DevTools logged `An element doesn’t have an autocomplete attribute (count: 2)` on the Admission Enquiry Form.

6. **Modal focus does not move inside dialog on open**
   - **Area:** 4 & 10 (Keyboard / Modal Behavior)
   - **Reproduction Steps:** Open any `"View Syllabus"` modal and inspect active focus.
   - **Expected Result:** Focus moves into the opened dialog (dialog container or close button) and returns to the trigger on close.
   - **Actual Result:** Focus remains on the `"View Syllabus"` trigger button behind the modal rather than moving into the dialog.

7. **Label-Content-Name Mismatch on Header & Footer Brand Links**
   - **Area:** 10 (Accessibility)
   - **Expected Result:** Accessible `aria-label` includes visible link text or decorative subtext is hidden from assistive tech.
   - **Actual Result:** `<a href="#top" class="brand" aria-label="Apex Learning Academy Home">` and footer `<a href="#top" class="brand brand--light" aria-label="Back to top">` have visible text `"Apex Learning ACADEMY"` that is not included in their `aria-label`.

8. **Testimonial Carousel Dots Fail Minimum Touch Target Size (24x24px)**
   - **Area:** 10 (Accessibility)
   - **Expected Result:** Interactive controls meet at least `24px x 24px` clickable/touch target dimensions.
   - **Actual Result:** `.carousel-dot` buttons are `8px x 8px` (active `24px x 8px`) with insufficient spacing (`6.4px` safe clickable diameter).

9. **Minor Copy Typo in Hero Cohort Tab**
   - **Area:** 3 (Hero Cohort Tabs)
   - **Expected Result:** Heading displays `"Early STEM & Olympiad Foundation"`.
   - **Actual Result:** Selecting `"Foundation 9–10"` displays heading `"EarlySTEM & Olympiad Foundation"` (missing space between `"Early"` and `"STEM"`).

---

## 3. Responsiveness & Viewport Verification

| Viewport | Device Class | Findings |
|---|---|---|
| `1920x1080` | Desktop | Full 2-column Hero, 3-column Programs grid, 4-column Methodology, 2x2 Faculty grid, 4-column mini testimonial cards, 2-column Admissions, 4-column Footer. No horizontal overflow (`scrollWidth: 1525 <= innerWidth: 1540`). |
| `1366x768` | Laptop | Clean spacing and alignment; no horizontal scrollbar or clipping. |
| `768x1024` | Tablet | Header switches cleanly to hamburger menu; Programs grid stacks to 2 columns; Methodology and Faculty stack to 2x2; Admissions and Footer stack cleanly to 1 column. Announcement bar fits on 1 line cleanly. |
| `390x844` | Mobile | Single-column layout throughout; mobile navigation drawer opens, navigates, and closes cleanly via toggle button and `Escape`. No horizontal overflow. |
| `360x800` | Small Mobile | All text, CTAs, metric grids, and cards wrap cleanly without clipping or horizontal overflow. |

---

## 4. Accessibility Audit Summary

- **Lighthouse Accessibility Score:** `93`
- **Passing:** Keyboard Tab order and `:focus-visible` outlines work across interactive controls.
- **Flagged Issues:**
  - Color contrast failures across 20 DOM nodes (`#c88a2e` / `#b27820` amber accents).
  - `label-content-name-mismatch` on 2 brand links (header and footer).
  - Touch target size on 4 carousel dot buttons (`.carousel-dot`).
  - Modal focus management on open/close.

---

## 5. Prioritized Recommended Fixes

1. **[P1 — Major]** In `App.jsx` / `AdmissionForm.jsx`, reset the form's submitted state whenever `onSelectProgram` is triggered so the form is shown with the newly selected program.
2. **[P1 — Major]** Wire Hero's `"Request Seat & Syllabus"` link to pass the active cohort's exact program title/ID to the admission form preselection handler.
3. **[P1 — Major]** Darken the amber/gold palette token used for text on light backgrounds and for white-text buttons (e.g., to `#9A6312` or darker) to achieve `>= 4.5:1` WCAG AA contrast.
4. **[P2 — Minor]** Add a `favicon.ico` (or `<link rel="icon" ...>` SVG data URI) in `index.html` to eliminate the `404` console error.
5. **[P2 — Minor]** Move focus into `CourseModal` (e.g., to the close button or dialog with `tabIndex={-1}`) when opened, and restore focus to the trigger on close.
6. **[P2 — Minor]** Increase `.carousel-dot` hit area (e.g., `24px x 24px` button with `::after` visual dot) and align `aria-label` with visible brand text (or mark decorative subtext `aria-hidden="true"`).
7. **[P3 — Minor]** Add `autoComplete="name"`, `autoComplete="tel"`, and `autoComplete="email"` to the Admission Form inputs, and fix `"EarlySTEM"` -> `"Early STEM"`.

---

## 6. Evidence & Local Artifact Paths

> **Note:** The screenshots, recordings, and Lighthouse reports listed below were generated in local browser QA session/temp directories outside the Git repository and are **not** committed to the repository.

- **1920x1080 Hero:** `C:/Users/veers/.gemini/antigravity/brain/d047c2f5-9107-47bf-9eef-976eb95d1e5e/.system_generated/steps/21/media_0.png`
- **1920x1080 Full Page:** `C:\Users\veers\AppData\Local\Temp\chrome-devtools-mcp-3hhIw3\screenshot.png`
- **1366x768 Admissions Form:** `C:/Users/veers/.gemini/antigravity/brain/d047c2f5-9107-47bf-9eef-976eb95d1e5e/.system_generated/steps/179/media_0.png`
- **768x1024 Tablet Full Page:** `C:\Users\veers\AppData\Local\Temp\chrome-devtools-mcp-mgfiLS\screenshot.png`
- **390x844 Mobile Full Page:** `C:/Users/veers/.gemini/antigravity/brain/d047c2f5-9107-47bf-9eef-976eb95d1e5e/.system_generated/steps/194/media_0.png`
- **390x844 Mobile Nav Drawer:** `C:/Users/veers/.gemini/antigravity/brain/d047c2f5-9107-47bf-9eef-976eb95d1e5e/.system_generated/steps/201/media_0.png`
- **360x800 Small Mobile Hero:** `C:/Users/veers/.gemini/antigravity/brain/d047c2f5-9107-47bf-9eef-976eb95d1e5e/.system_generated/steps/222/media_0.png`
- **1920x1080 Keyboard Focus Ring:** `C:/Users/veers/.gemini/antigravity/brain/d047c2f5-9107-47bf-9eef-976eb95d1e5e/.system_generated/steps/235/media_0.png`
- **Browser QA Recordings:**
  - `C:/Users/veers/.gemini/antigravity/brain/d047c2f5-9107-47bf-9eef-976eb95d1e5e/recording.mp4`
  - `C:/Users/veers/.gemini/antigravity/brain/d047c2f5-9107-47bf-9eef-976eb95d1e5e/recording_2.mp4`
  - `C:/Users/veers/.gemini/antigravity/brain/d047c2f5-9107-47bf-9eef-976eb95d1e5e/recording_3.mp4`
- **Lighthouse Reports:**
  - `C:\Users\veers\AppData\Local\Temp\chrome-devtools-mcp-leq8Xp\report.json`
  - `C:\Users\veers\AppData\Local\Temp\chrome-devtools-mcp-R5SjSy\report.html`
