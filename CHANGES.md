# LaunchFlow — Changes & Rationale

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

## Server Change

**`listPages()` returns `promptNotes`**
Sidebar was showing identical titles for all saved pages. Notes snippet in list differentiates entries without opening each one.

---

## Code Quality

| Before | After | Why |
|---|---|---|
| State reset duplicated in 2 places | `clearWorkingState()` helper | Single source of truth |
| `generated`, `hasPendingGenerate` | `canSave`, `hasUnsavedDraft` | Names match actual jobs |
| `setLoading` read label back from DOM | `state.syncLabel` tracks it | No DOM round-trip |
| "Draft loaded" after save | `getDraftStatus()` → "Saved" / "Generated — unsaved" / "No page loaded" | Accurate status |
| Copy button — no visible feedback | Green glow for 1.5s via `.success` class | Confirms action without changing button text |

---

## What Remains Rough

- Notes don't influence generated copy — only echo in a callout box. Real AI integration needed.
- All saved pages share the same name — no auto-naming from notes or timestamp.
- Server store is in-memory — pages lost on restart. No disk persistence.
- No delete page capability.
- iframe has no `sandbox` attribute — preview can access parent context.
