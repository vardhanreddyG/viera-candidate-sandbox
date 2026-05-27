# LaunchFlow — Session Summary

## Short Summary

The prototype had three bugs that broke the core path entirely: `generatePage` read the wrong response field and crashed, `savePage` sent wrong field names so every save returned an error, and `openPage` left a stale flag that ghosted subsequent guards. Fixed all three.

Beyond the bugs, the generated HTML was template-identical across all offers — same card copy, same CTA, same structure regardless of what was selected. Rewrote `buildLandingPageHtml` to derive copy from each offer's actual angle and audience: h1 becomes the value prop, CTA text is offer-specific, card bodies vary per offer, and user notes surface visibly rather than as a labeled debug box. Also fixed a brittle `offerId` extraction that would have broken for any offer ID with a non-standard segment count.

The slice now works end-to-end: select offer → enter notes → generate → preview → save → reopen. localStorage restores the last open page per offer on return.

---

## What Path Works End-to-End

Select an offer → enter hook notes → generate landing page → preview HTML in iframe → save → reopen from sidebar. localStorage remembers the last open page per offer and restores it on next visit.

---

## Bug Fixes

**`generatePage()` — `data.page` → `data.draft`**
Server always returns `{ draft }`. Frontend was reading `data.page` → crash on every generate.

**`savePage()` — wrong field names**
Frontend sent `{ content, notes }`. Server expects `{ html, promptNotes }` → save always returned `invalid_html`.

**`openPage()` didn't reset `hasUnsavedDraft`**
After confirming "lose draft" guard, flag stayed `true`. Next action triggered a stale ghost guard.

---

## Product Decisions

**Save disabled until generate**
Typing notes alone doesn't enable Save. Notes without regenerate = stale HTML. `canSave` flag gates the button — only generate sets it `true`, notes input and save reset it.

**Guards fire only after generate, not on notes typing**
`hasUnsavedDraft` separates "real work at risk" (generated HTML) from "just typed some text." Less interruption, clearer intent.

**Save updates existing page if one was open**
`sourcePageId` tracks which page was open before generate. Save targets that id → update, not new entry. Without this, every generate + save created a duplicate.

**`+ New Page` button in sidebar**
Offer re-tap to reset was undiscoverable. Explicit button is always findable, zero ambiguity.

**Auto-reopen last page on offer select**
Restored after adding New Page button. Convenience without confusion — user has clear escape path now.

---

## Server Changes

**`listPages()` returns `promptNotes`**
Sidebar was showing identical titles for all saved pages. Notes snippet in list differentiates entries without opening each one.

**Generated HTML is offer-specific**
Original template produced identical card copy for every offer. Replaced with copy derived from each offer's `angle` and `audience`:
- H1 uses `angle` as the value prop instead of the product name
- CTA text is per-offer ("Apply for Founder Sprint", "Claim your seat", "See how it works")
- Card bodies derive from angle and audience — distinct per offer
- Notes surface as a standalone paragraph in card 3 and bolded in the bullet list, not a labeled debug box
- `safeAudienceLower` added for correct mid-sentence casing

**`savePage()` — offerId extraction robustness**
Was slicing fixed `_`-delimited segments (`slice(0,3)`), breaking for any offer ID with a different segment count. Replaced with suffix-strip regex: strip `draft_` prefix, strip trailing `_\d+` timestamp. Works for any offer ID structure.

---

## Code Quality

| Before | After | Why |
|---|---|---|
| State reset duplicated in 2 places | `clearWorkingState()` helper | Single source of truth |
| `generated`, `hasPendingGenerate` | `canSave`, `hasUnsavedDraft` | Names match actual jobs |
| `setLoading` read label back from DOM | `state.syncLabel` tracks it | No DOM round-trip |
| "Draft loaded" after save | `getDraftStatus()` → "Saved" / "Generated — unsaved" / "No page loaded" | Accurate status |
| Copy button — no visible feedback | Green glow for 1.5s via `.success` class | Confirms action without changing button text |
| Dead `.section p` CSS rule | Removed | No `<p>` inside `.section` |
| `effectiveNotes` intermediate variable | Inlined into `safeNotes` | Unnecessary indirection |

---

## What I Used AI For

Used Claude Code throughout to trace code paths, validate against spec, catch the brittle offerId regex, spot dead CSS, and draft commit messages. Kept quality judgment for myself: reviewed every generated HTML change, rejected the original template's generic card copy, chose how notes should surface (structure change, not content rewrite), decided `promptNotes` XSS in sidebar wasn't worth fixing for sandbox scope.

---

## What Remains Rough

- Generated copy is deterministic template, not real AI — notes influence tone but don't drive unique copy per generation
- All saved pages get the same name — no auto-naming from notes or timestamp
- Server store is in-memory — pages lost on restart, no disk persistence
- No delete page capability
- `iframe` has no `sandbox` attribute — preview can access parent context

---

## With One More Day

Wire a real Claude API call in `generateDraft` — pass offer context and notes as a structured prompt, stream the response, return genuinely unique copy per generation. That's the gap between "working slice" and "product worth showing."
