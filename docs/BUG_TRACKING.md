# Bug Tracking Register — Apex Learning Academy

**Baseline Tag:** `v0.1.0-baseline` (`5d3b87b`)  
**Source Audit:** [INITIAL_QA_REPORT.md](./INITIAL_QA_REPORT.md)  
**Status Summary:** 0 Critical | 3 Major | 6 Minor (All **Open** — awaiting fix phase)

> **Metric Reconciliation Flag:**
> The initial QA summary records **47 total checks (40 passed, 7 failed)** while this register tracks **9 individual findings (3 Major, 6 Minor)**. Both figures are preserved without altering or inventing test results; the difference reflects grouped sub-checks (e.g., multiple Lighthouse accessibility rules or console/network checks) counted together in the 47-check summary.

---

## Bug Index

| ID | Severity | Priority | Area | Summary | Status |
|---|---|---|---|---|---|
| `BUG-001` | Major | P1 | Admission Form | Clicking "Enquire Now" after submitting leaves form stuck on confirmation screen | Open |
| `BUG-002` | Major | P1 | Hero / Preselection | Hero "Request Seat & Syllabus" CTA does not preselect active cohort's program | Open |
| `BUG-003` | Major | P1 | Accessibility / CSS | Insufficient WCAG AA contrast on amber/gold accents & CTA button (20 nodes) | Open |
| `BUG-004` | Minor | P2 | Console / Network | `/favicon.ico` returns HTTP 404 and logs a console error | Open |
| `BUG-005` | Minor | P3 | Forms / Console | Missing `autocomplete` attributes on 2 admission form inputs | Open |
| `BUG-006` | Minor | P2 | Accessibility / Modal | Opening Course Syllabus modal does not move keyboard focus inside dialog | Open |
| `BUG-007` | Minor | P2 | Accessibility / Nav | `label-content-name-mismatch` on header and footer brand links (2 nodes) | Open |
| `BUG-008` | Minor | P2 | Accessibility / Carousel | Testimonial `.carousel-dot` buttons fail 24x24px minimum touch target size (4 nodes) | Open |
| `BUG-009` | Minor | P3 | Content / Copy | Missing space in `"EarlySTEM & Olympiad Foundation"` in Hero Foundation tab | Open |

---

## Detailed Bug Records

### BUG-001: Post-Submission "Enquire Now" Does Not Reset Confirmation Screen
- **Severity:** Major | **Priority:** P1 | **Status:** Open
- **Steps to Reproduce:**
  1. Fill out the Admission Enquiry Form with valid data and click `"Request Counselling Slot"`.
  2. Confirm the `"Counselling Request Received..."` confirmation view is displayed.
  3. Scroll up to `#programs` and click `"Enquire Now"` on a different course.
- **Expected:** Scrolls to `#admissions`, resets the submitted state, and displays the form with the newly chosen program preselected.
- **Actual:** Scrolls to `#admissions`, but remains stuck on the previous confirmation screen.
- **Recommended Fix:** Reset `AdmissionForm`'s submitted state whenever `onSelectProgram` is invoked (e.g., via a selection counter/key or callback reset).

### BUG-002: Hero "Request Seat & Syllabus" Does Not Preselect Active Cohort Program
- **Severity:** Major | **Priority:** P1 | **Status:** Open
- **Steps to Reproduce:**
  1. In the Hero `"Interactive Batch Preview"` card, select `"Foundation 9–10"` or `"NEET Scholar"`.
  2. Click `"Request Seat & Syllabus →"`.
- **Expected:** Scrolls to `#admissions` and preselects `Apex Horizon` or `Apex Vital` in the Target Program dropdown.
- **Actual:** Scrolls to `#admissions`, leaving Target Program at `"Choose a program"`.
- **Recommended Fix:** Map each cohort in `COHORT_SNAPSHOTS` to its exact `COURSES` title/ID and pass that to `onSelectProgram`.

### BUG-003: Insufficient WCAG AA Color Contrast on Amber/Gold Accents & CTA
- **Severity:** Major | **Priority:** P1 | **Status:** Open
- **Affected Elements (20 DOM nodes):**
  - `#ffffff` text on `#c88a2e` (Hero `"Request Seat & Syllabus"`): **2.94:1** (requires 4.5:1)
  - `#c88a2e` text on `#faf8f5` / `#ffffff` (`.brand__sub`, `.cohort-card__kicker`, `.section-kicker`): **2.77:1 – 2.94:1**
  - `#b27820` text on `#fdf4e7` (`.course-card__badge`): **3.44:1**
- **Recommended Fix:** Darken the amber/gold text and button palette tokens (e.g., `#9A6312` or darker) to achieve `>= 4.5:1` contrast.

### BUG-004: 404 Console Error for `/favicon.ico`
- **Severity:** Minor | **Priority:** P2 | **Status:** Open
- **Expected:** All page assets return HTTP `200` with zero console errors.
- **Actual:** `GET http://localhost:5173/favicon.ico` returns `404 (Not Found)`.
- **Recommended Fix:** Add `favicon.ico` in `public/` or configure `<link rel="icon" ...>` in `index.html`.

### BUG-005: Missing `autocomplete` Attributes on Admission Form Inputs
- **Severity:** Minor | **Priority:** P3 | **Status:** Open
- **Actual:** DevTools logged `An element doesn’t have an autocomplete attribute (count: 2)`.
- **Recommended Fix:** Add `autoComplete="name"`, `autoComplete="tel"`, and `autoComplete="email"` to the corresponding inputs in `AdmissionForm.jsx`.

### BUG-006: CourseModal Does Not Move Focus Inside Dialog on Open
- **Severity:** Minor | **Priority:** P2 | **Status:** Open
- **Expected:** Focus moves into the opened dialog and returns to the trigger button on close.
- **Actual:** Focus remains on the `"View Syllabus"` button behind the backdrop.
- **Recommended Fix:** Focus the modal close button or dialog container (`tabIndex={-1}`) on open and restore focus to the previously focused element on close.

### BUG-007: Label-Content-Name Mismatch on Header & Footer Brand Links
- **Severity:** Minor | **Priority:** P2 | **Status:** Open
- **Actual:** Header (`aria-label="Apex Learning Academy Home"`) and footer (`aria-label="Back to top"`) brand links do not include the visible `"Apex Learning ACADEMY"` text in their `aria-label`.
- **Recommended Fix:** Align `aria-label` with visible text or mark decorative subtext with `aria-hidden="true"`.

### BUG-008: Carousel Dot Buttons Fail Minimum Touch Target Size (24x24px)
- **Severity:** Minor | **Priority:** P2 | **Status:** Open
- **Actual:** `.carousel-dot` buttons measure `8px x 8px` (`24px x 8px` active).
- **Recommended Fix:** Expand `.carousel-dot` clickable area to at least `24px x 24px` while keeping the visual pill rendered via `::after`.

### BUG-009: Copy Typo in Hero Cohort Tab (`"EarlySTEM"`)
- **Severity:** Minor | **Priority:** P3 | **Status:** Open
- **Actual:** `"Foundation 9–10"` tab displays `"EarlySTEM & Olympiad Foundation"`.
- **Recommended Fix:** Update `"EarlySTEM"` to `"Early STEM"` in `src/data/academyData.js`.
