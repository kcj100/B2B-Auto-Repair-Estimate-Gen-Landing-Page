# Frontend Improvement Implementation Plan — Northline Collision Landing Page

> **Purpose:** Tracking plan for the frontend-only improvements identified in the design review. No backend, no form submission, no new services.
>
> **Status:** Phase 0 locked. Check items off in place as each slice lands.
>
> **Constraint:** Static UI and copy only. The estimate form may keep its current fake success state. Do not wire Supabase, email, uploads, or a real scheduler in this plan.

---

## How to use this file

- Work top to bottom. Later phases assume the page order from Phase 1.
- Check a box only when the change is visible in the browser at desktop and at a phone width.
- Items marked **Content gate** need a real fact from the shop. Until that fact exists, use the placeholder called out in the item and leave the box open.
- Leave the single-page structure, sticky header, amber pill buttons, quiet motion, and the existing confirmation state in place.

### Master progress

- [x] Phase 0 — Decisions and content gates
- [ ] Phase 1 — Page order and copy
- [ ] Phase 2 — Header, mobile call bar, and closing block
- [ ] Phase 3 — Hero, proof, and sample estimate
- [ ] Phase 4 — Middle of the page (one explanation, insurance, FAQ)
- [ ] Phase 5 — Estimate form
- [ ] Phase 6 — Visual system
- [ ] Phase 7 — Before / after (asset-gated)
- [ ] Phase 8 — Browser pass

---

## 1. Current baseline

- **Stack:** Vite 7, React 18, TypeScript, Tailwind CSS 3, `lucide-react`, Inter.
- **Page:** One scrolling landing page in `src/App.tsx`: `Header`, `Hero`, `TrustBar`, `WhatEstimateIncludes`, `ProcessSteps`, `EstimateForm`, `FinalCta`, `Footer`.
- **Supporting UI:** `src/components/SampleEstimateCard.tsx` (desktop hero only, `hidden lg:block`), `src/components/Reveal.tsx`, `src/hooks/useRevealOnScroll.ts`.
- **Look:** `ink-950` through `ink-500` with `amber-400`. Grain overlay, hero grid, soft amber glows. Hero photo at `/images/hero-shop.jpg` is present but held at low opacity under two dark scrims.
- **Known shop facts already on the page:** Northline Collision, Springfield MA, Western MA, (555) 123-4567, Mon–Fri 8am–5pm, reply within one business day, direct insurance coordination, 12-month workmanship warranty.
- **Not on the page yet:** street address, public email, Google rating, years in business, certifications, insurer list, before/after photos.

### Files this plan expects to touch

- [ ] `src/App.tsx` — section order, header, hero, trust, process, form, close, footer, FAQ, insurance band
- [ ] `src/components/SampleEstimateCard.tsx` — sample line items with amounts, all breakpoints
- [ ] `src/index.css` and `tailwind.config.js` — type, surfaces, grid limited to the hero or removed
- [ ] `index.html` — display font link, title/description if the headline changes
- [ ] `public/` — wordmark or logo asset, optional before/after images, optional insurer marks

---

## 2. Phase 0 — Decisions and content gates

Lock these before rewriting sections so placeholders do not get baked in as if they were real.

### Path

- [x] Choose the customer path and use it everywhere (hero, steps, buttons, form).
  - **Locked:** request a time, then come in for the inspection.
  - Walk-ins stay available during posted hours, stated in one sentence under the hero button: “Walk-ins are welcome Mon–Fri, 8am–5pm.”
- [x] Remove mixed instructions. “Bring it in, and we’ll take it from there” and “fill out the form so we can schedule” should not both be the main instruction.

### Phase 0 lock

Facts and omissions live in `src/shop.ts`. Later phases should read from there instead of inventing shop details.

**Kept as written:** (555) 123-4567, Mon–Fri 8am–5pm, 12-month workmanship warranty, reply within one business day, Springfield, MA, Western MA.

**Still omitted (boxes below stay open until a real fact arrives):** street address, public email, Google rating, years in business, certifications, insurer names, before/after photos. Directions URL is city-level (`Springfield, MA`) and can be swapped when a street exists. The success screen does not mention email.

### Content gates

Use the placeholder in parentheses until the shop supplies the real value. Do not invent ratings, years, certifications, or insurer relationships.

- [ ] Street address (placeholder in use: “Springfield, MA” and `shop.directionsHref`, a city search that can be updated)
- [ ] Public email for the success screen (placeholder in use: “reply to our email” is omitted)
- [ ] Google rating and review count (placeholder in use: no stars)
- [ ] Years in business (placeholder in use: omitted)
- [ ] Certifications such as I-CAR or ASE (placeholder in use: omitted)
- [ ] Insurers they actually work with (placeholder in use: no logos; insurance copy stays generic)
- [ ] Before/after photo pairs the shop can publish (placeholder in use: skip Phase 7)
- [x] Confirm the phone number, hours, and warranty wording that are already on the page are the ones to keep

---

## 3. Phase 1 — Page order and copy

**Goal:** One promise, one path, less repetition. Rearrange before restyling so later phases edit the surviving sections.

### Target order

1. Header
2. Hero (copy, proof, sample estimate)
3. Trust strip (only facts that did not move into the hero)
4. One “what happens” section (merge the current estimate grid and the three steps)
5. Insurance band
6. Estimate form
7. FAQ
8. Close (call, hours, address — not another scroll-to-form button)
9. Footer
10. Sticky mobile bar (phone widths only)

### Checklist

- [ ] Lead the headline with the written estimate, the in-person structural check, and Western Mass
- [ ] Retire “Collision repair done right” as the main line
- [ ] State the chosen path in the hero subcopy
- [ ] Under the hero button, one sentence: request a time, or come by during shop hours
- [ ] Change eyebrows so they carry place or proof (“Springfield · Free inspection”) instead of repeating the heading
- [ ] Merge `WhatEstimateIncludes` and `ProcessSteps` into one shorter section
- [ ] Keep three steps: send the request, come in for the inspection, leave with a written breakdown and a decision
- [ ] Delete the second explanation of the same inspection
- [ ] Move the form above the FAQ so the ask arrives before more explanation
- [ ] Point the final block at calling and directions, not back up to the form
- [ ] Update `index.html` title and meta description so they match the new headline
- [ ] Read the full page out loud once and cut any sentence that restates the hero

---

## 4. Phase 2 — Header, mobile call bar, and closing block

**Goal:** A person on a phone can call or start an estimate without hunting. The end of the page lets them call, not scroll backward.

### Header

- [ ] Keep the sticky header and the wordmark
- [ ] Show tap-to-call on small screens. The number is currently `hidden` below `sm`
- [ ] Stop “Free Estimate” from clipping beside the wordmark around 390px
- [ ] Use a short “Estimate” label or an icon button if the full phrase does not fit
- [ ] Add hours, or a “Hours” text treatment, and a directions link once Phase 0 has an address
- [ ] Keep the header free of a full marketing nav

### Sticky mobile bar

- [ ] Add a fixed bottom bar below the `lg` breakpoint with two actions: Call, Estimate
- [ ] Estimate scrolls to the form (`scroll-mt` already accounts for the sticky header; add offset for the new bar)
- [ ] Hide the bar when the form or the success state is on screen so it does not cover the submit button
- [ ] Give the page bottom padding equal to the bar height so the footer is not covered
- [ ] Respect `safe-area-inset-bottom`

### Closing block and footer

- [ ] Replace the final “Request a Free Estimate” button and down-arrow with phone, hours, and address
- [ ] Remove the interaction that scrolls upward to the form
- [ ] Repeat the phone as a `tel:` link, large enough to tap
- [ ] Footer keeps the wordmark, phone, place, and hours, without a third copy of the hero pitch
- [ ] If Phase 0 has no email, delete “reply to our email” wherever it appears

---

## 5. Phase 3 — Hero, proof, and sample estimate

**Goal:** The first screen shows a shop, a specific promise, and a sample of the paper the customer will get.

### Hero photograph

- [ ] Raise the photo so the right side reads as a bay, a car, or panel work
- [ ] Keep a dark scrim behind the headline so the text stays high contrast
- [ ] Soften or remove the second full-bleed gradient if it is what is hiding the photo
- [ ] Leave the photo decorative (`alt=""`) while it sits behind type
- [ ] Check the headline, subcopy, and button against the photo at 390px, 768px, and 1280px

### Proof next to the button

- [ ] Place two existing facts beside or under the hero button: reply within one business day, and the 12-month workmanship warranty
- [ ] Add a street address or directions link when Phase 0 supplies it
- [ ] Add a Google rating only when Phase 0 supplies a real score and count
- [ ] Add years in business or certification marks only when Phase 0 supplies them
- [ ] Trim the trust strip so it does not repeat those same facts in the same words
- [ ] Keep insurer logos out until the shop names real carriers

### Sample estimate card

- [ ] Show the card under the hero copy on small screens, not only from `lg` up
- [ ] On small screens, use a compact card so it does not push the button below a long scroll
- [ ] Replace “Included / Itemized / Reviewed” tags with sample dollar amounts or ranges
- [ ] Label the card “Sample” so the figures cannot be read as this customer’s price
- [ ] Keep the `$0.00` inspection fee only alongside those repair figures
- [ ] Include one structural or safety line and one refinish line so the card matches the spoken promise
- [ ] At desktop, keep the card in the right column, aligned with the headline rather than floating in empty space

---

## 6. Phase 4 — Middle of the page

**Goal:** After the hero, a person should understand the visit, the insurance help, and the common questions, then reach the form.

### One process section

- [ ] Render the three steps as a horizontal row from `md` up and a stack below that
- [ ] Use a timeline treatment (number, title, one sentence) rather than another icon-card grid
- [ ] Mention photos as optional in the first step
- [ ] Mention insurance coordination in the third step only if the insurance band does not already say it
- [ ] End the section with one line: after the walkthrough, the customer decides, with no obligation

### Insurance band

- [ ] Add a short band between the process and the form
- [ ] State that the shop talks to the carrier and the customer is not left to chase a supplement alone
- [ ] Note what the customer brings: insurance card, claim number if they have one, photos
- [ ] Say that a claim is optional and paying themselves is fine
- [ ] Add carrier marks only from the Phase 0 list

### FAQ

- [ ] Add a static FAQ after the form
- [ ] Use a plain list or disclosure rows, not another four-up card grid
- [ ] Cover these questions:
  - [ ] Do I need an appointment, or can I drive in during shop hours?
  - [ ] Can you estimate from photos alone?
  - [ ] How long does the in-shop inspection take?
  - [ ] Do you work with my insurer?
  - [ ] What if the car is not drivable?
  - [ ] Is there a rental while the car is in the shop?
  - [ ] What if the car is totaled?
  - [ ] What does the 12-month workmanship warranty cover?
- [ ] Keep each answer to two or three sentences
- [ ] Where the shop has not decided (rental, total-loss policy), write the honest limit instead of a promise

---

## 7. Phase 5 — Estimate form

**Goal:** The form asks for what the shop needs on the first call, and it works from a phone camera. Submission stays client-side.

### Fields and order

- [ ] Put phone first and keep it required
- [ ] Make email optional and move it after phone
- [ ] Keep full name required
- [ ] Keep vehicle as one required field (year, make, model) unless splitting into three still fits one row on desktop
- [ ] Add an optional VIN line
- [ ] Add a required choice: drivable, or needs a tow. Use chips or radios, not a long select
- [ ] Add a required choice: insurance claim, or paying themselves
- [ ] Add an optional preferred day or time window (a short text field or a few chips such as Morning / Afternoon)
- [ ] Keep the damage description required
- [ ] Update placeholders so they sound like a shop visit, not a software demo

### Photos

- [ ] Accept HEIC as well as JPG and PNG, and say that iPhone photos are fine
- [ ] Show a thumbnail for each selected image, with the filename truncated
- [ ] Keep remove controls and their accessible names
- [ ] Allow drag-and-drop on desktop. Tap-to-pick remains the mobile path
- [ ] State a reasonable count or size hint in the drop zone (frontend hint only; nothing is uploaded)

### Submit and success

- [ ] Put “about a minute” and “we call within one business day” with the submit button
- [ ] Repeat shop hours under the button
- [ ] Leave validation on native required fields
- [ ] On success, show the phone number, the hours, and what to bring (registration, insurance card if they are filing, photos)
- [ ] Show the public email only if Phase 0 supplied one
- [ ] Keep “Submit another request” for the demo reset
- [ ] Do not add a loading spinner that implies a network request

### Form layout

- [ ] Keep the card narrow (`max-w-3xl`) and the labels above the fields
- [ ] Stack the new choice groups full width on small screens
- [ ] Confirm the sticky mobile bar does not cover the submit button or the success actions
- [ ] Confirm file chips and thumbnails wrap instead of widening the page

---

## 8. Phase 6 — Visual system

**Goal:** Keep ink and amber. Make the page feel like one shop, with sections that are easy to tell apart.

### Surfaces and grid

- [ ] Remove the background grid from every section except the hero, or remove it entirely if the photo is doing that work
- [ ] Separate the page, the process band, and the form with clearer surface steps than the current near-black ink scale
- [ ] Keep grain and the soft amber glow at their current strength
- [ ] Leave section padding tighter than the current `py-24` / `py-32` / `py-44` rhythm so the form arrives sooner

### Type

- [ ] Add one display face for headings only. Keep Inter for body, labels, and the form
- [ ] Load it from the existing Google Fonts link in `index.html` with the weights the headings actually use
- [ ] Apply it to `h1`–`h3`, not to buttons or inputs
- [ ] Check that the display face still fits the hero on a 390px screen without overflow

### Logo

- [ ] Replace the Lucide wrench with a wordmark for “Northline”
- [ ] Use the same wordmark in the header and the footer
- [ ] Keep the amber accent on the mark so the header still ties to the buttons

### Card variety

- [ ] Sample estimate reads as a paper breakdown (mono figures, a sample stamp, a total row)
- [ ] Process reads as a timeline
- [ ] Insurance band is a single strip, not four feature tiles
- [ ] FAQ is a list
- [ ] Form remains the only large input card
- [ ] Remove hover treatments that only darken identical tiles, once those tiles are gone

---

## 9. Phase 7 — Before / after (asset-gated)

Skip this phase if Phase 0 has no publishable pairs. Do not use stock collision photos.

- [ ] Place one pair after the hero or inside the process section
- [ ] Label each image “Before” and “After,” with the repair type (bumper, quarter, refinish)
- [ ] Provide real `alt` text that describes the panel and the result
- [ ] Crop for both a wide desktop frame and a square or 4:5 phone frame
- [ ] Compress to WebP or AVIF with a JPEG fallback, and keep each image well under a few hundred KB
- [ ] Lazy-load these images. Keep the hero photo high priority
- [ ] If a second pair exists, show it. Stop at two

---

## 10. Phase 8 — Browser pass

Check these after the last phase you intend to ship. Widths: 390, 768, 1280.

### First screen

- [ ] Headline and button are readable on top of the photo
- [ ] The sample estimate is visible without a horizontal scroll
- [ ] The phone number is tappable on a phone
- [ ] “Estimate” in the header is fully visible
- [ ] The sticky bar does not cover the hero button on first paint

### Path

- [ ] Header Estimate, hero button, and sticky Estimate all land on the form
- [ ] The closing section does not scroll back to the form
- [ ] The down-arrow is gone from any control that moves up the page
- [ ] One customer path is used in the hero, the steps, and the form

### Form behavior (no backend)

- [ ] Submitting empty required fields shows the browser’s validation
- [ ] Email can be left blank
- [ ] Drivable / tow and insurance / self-pay can each be chosen once
- [ ] A JPG and, if available, a HEIC file produce a thumbnail and a truncated name
- [ ] Removing a photo updates the list
- [ ] Success shows phone, hours, and what to bring
- [ ] “Submit another request” returns to an empty form
- [ ] The sticky bar gets out of the way while the form is on screen

### Rest of the page

- [ ] Process, insurance, FAQ, and form are visually distinct
- [ ] No section repeats the hero paragraph
- [ ] FAQ answers that depend on an unknown shop policy stay honest
- [ ] Footer and close match the header phone, hours, and address
- [ ] Keyboard focus is visible on the header, the sticky bar, the form, and disclosure controls
- [ ] With reduced motion on, reveal content is visible immediately and the page still scrolls to the form
- [ ] No horizontal overflow at 390px (trust line, file chips, sample card, display headline)

### Explicitly out of this pass

- [ ] No Supabase calls
- [ ] No real file upload
- [ ] No email send
- [ ] No new route or second page
- [ ] No invented reviews, star ratings, certifications, or insurer logos

---

## 11. Suggested build slices

Each slice is meant to be reviewable on its own. Check the slice when its phase boxes above are done.

- [ ] **Slice A — Structure and copy.** Phases 0 and 1. Page order and wording only, existing visual system.
- [ ] **Slice B — Reachability.** Phase 2. Header, sticky bar, closing block.
- [ ] **Slice C — First screen.** Phase 3. Photo, proof, sample card with amounts.
- [ ] **Slice D — Story and questions.** Phase 4. Timeline, insurance band, FAQ.
- [ ] **Slice E — Form.** Phase 5.
- [ ] **Slice F — Finish.** Phases 6 and 7, then the Phase 8 browser pass.

---

## 12. Leave alone

- [ ] Single scrolling page
- [ ] Sticky header
- [ ] Amber pill primary buttons
- [ ] Client-side confirmation state as the stand-in for submit
- [ ] Quiet motion, including the reduced-motion path in `useRevealOnScroll`
- [ ] Grain and amber glow at current strength
