# Chunking Chinese Builder — System Guide

This repository contains a **Cursor Canvas** flashcard app (`chunking-chinese.canvas.tsx`) for learning
Mandarin through the "chunking" method (inspired by Will Hart's *Chunking Chinese*): instead of
memorizing isolated words, the learner memorizes reusable **sentence frames** ("chunks") and then
slots new vocabulary into them.

**This file is the source of truth for how the system works.** Any AI agent asked to add words or
chunks to the canvas should read this file first and follow the rules exactly. The most important
behavior is the **cross-referencing logic** described in Section 4.

---

## 1. What the app is

- A single self-contained Cursor Canvas file: `chunking-chinese.canvas.tsx`.
- It renders **only inside Cursor**, and only when the file sits directly inside a workspace's
  managed `…/.cursor/projects/<workspace>/canvases/` folder.
- All data lives inline in a `const INITIAL_CARDS: Flashcard[]` array near the top of the file.
  There is no database or network call — **to add/edit/remove content you edit that array.**

The UI has **two tabs**:
- **🧩 Sentence Chunks** — reusable grammar frames / patterns (the "templates").
- **📚 Vocabulary Words** — individual words the learner adds (the "fillers"), each showing how it
  slots into the chunks.

---

## 2. Data model

Two TypeScript types drive everything:

```ts
type Structure = {
  name: string;     // label for this usage pattern (SEE NAMING RULES — Section 5)
  formula: string;  // the sentence-builder template, e.g. "你觉得 + [Noun] + 怎么样？"
  chinese: string;  // example sentence; wrap the focal chunk/word in [brackets] (Section 6)
  pinyin: string;   // full pinyin with tone marks
  english: string;  // natural English translation
};

type Flashcard = {
  id: string;            // unique kebab/pinyin id, e.g. "kaoshi"
  word: string;          // the Hanzi headword or chunk, e.g. "考试" or "你觉得……怎么样？"
  pinyin: string;        // pinyin with tone marks
  english: string;       // short gloss / meaning
  partOfSpeech: string;  // DRIVES WHICH TAB IT APPEARS IN — see Section 3
  structures: Structure[]; // one or more usage patterns / example sentences
};
```

---

## 3. How a card is sorted into a tab (CRITICAL)

The tab is decided **purely by the `partOfSpeech` string**:

```ts
const isChunk = ["Phrase", "Sentence Frame", "Conjunction Pattern"].includes(card.partOfSpeech);
// isChunk === true  -> appears in the 🧩 Sentence Chunks tab
// isChunk === false -> appears in the 📚 Vocabulary Words tab
```

- A **Chunk** card MUST use one of exactly these `partOfSpeech` values:
  `"Phrase"`, `"Sentence Frame"`, or `"Conjunction Pattern"`.
- A **Vocabulary** card uses any other value, e.g. `"Adverb"`, `"Adjective"`, `"Noun / Verb"`, `"Verb"`.

If you add a new chunk and forget to use one of the three chunk values, it will wrongly show up in
the Vocabulary tab. If you add a vocab word and accidentally use a chunk value, it will hide in the
wrong tab. **Pick `partOfSpeech` deliberately.**

---

## 4. THE CORE LOGIC — cross-referencing when adding a new vocab word

When the learner adds a **new vocabulary word**, do the following:

### Step A — Always create a "Standard Usage" structure first
The first structure shows the most natural, everyday standalone use of the word — with its normal
collocations, measure words, and the verbs/nouns it commonly pairs with. Name it exactly
`"Standard Usage"` (or another base name that does **not** start with `Integration`).

### Step B — Scan every card currently in the 🧩 Sentence Chunks tab
Look at each chunk in `INITIAL_CARDS` whose `partOfSpeech` is `Phrase` / `Sentence Frame` /
`Conjunction Pattern`. For each chunk, decide whether the new word can be slotted into that chunk's
frame to produce a sentence that a **native speaker would actually say in daily life**.

### Step C — Apply the NATURALNESS FILTER (do not skip this)
This is the most important rule. **Do not force a word into a chunk just to fill the slot.**
- If slotting the word into a chunk produces a natural, common, daily-use sentence → add an
  integration structure for it.
- If the result would be awkward, grammatically odd, or something a native speaker wouldn't really
  say → **skip that chunk.** It is correct and expected to skip chunks.
- Quality over quantity. A word might integrate with 3 of 5 chunks, or only 1. That's fine.

### Step D — Add one "Integration:" structure per chunk that passes the filter
For each chunk that fits, append a structure whose `name` **starts with** `"Integration:"`
(e.g. `"Integration: Ask for Opinions"`). The `formula` should reference the chunk's frame with the
new word slotted in. The `chinese` example must use the chunk's pattern AND the new word, with both
the chunk markers and the word wrapped in `[brackets]` (Section 6).

### Step E — Report what you did
Briefly tell the learner which chunks you used and which you skipped (and why), so they're learning
real, natural Mandarin and understand the reasoning.

> **Why the naming matters:** the canvas automatically shows base structures by default and
> **collapses every structure whose `name` starts with `Integration`** behind a "Show N chunk
> combinations" toggle (see Section 7). So the `Integration:` prefix is functional, not cosmetic.

### Retrofitting older words
If a vocab word was added *before* some chunks existed, it won't have integrations for those newer
chunks. When asked, re-run Steps B–D against the current chunk list and append any new natural
integrations.

---

## 5. Structure naming rules (functional)

| Structure name pattern        | Behavior in the UI                                   |
|-------------------------------|------------------------------------------------------|
| Does **not** start with `Integration` | Always visible (core usage)                  |
| Starts with `Integration`     | Collapsed by default behind the toggle pill          |

- Core/base example: `"Standard Usage"`, `"Degree Modification"`, `"Delayed Spotlight"`.
- Integration example: `"Integration: Ask for Opinions"`, `"Integration: Recalling Past Events"`,
  `"Integration: Conflicting Feelings"`.

Keep integration names consistent so they read as a set. Common ones already in use:
- `Integration: Recalling Past Events` (pairs with the chunk `如果我没记错的话`)
- `Integration: Ask for Opinions` (pairs with `你觉得……怎么样？`)
- `Integration: Conflicting Feelings` (pairs with `一方面… 另一方面…`)

---

## 6. Formatting conventions

- **Bracket highlighting:** In the `chinese` field, wrap the focal chunk(s) and/or the target word in
  square brackets `[...]`. The `HighlightedSentence` component splits on `[...]` and renders the
  bracketed text in accent color + bold. Example:
  `"[你觉得]今天的[考试][怎么样]？"`
  Everything outside brackets renders as normal text. Brackets themselves are not displayed.
- **Pinyin:** always include tone marks (e.g. `kǎo shì`, not `kao shi`). The example `pinyin` field is
  the romanization of the full `chinese` sentence.
- **English:** a natural translation, not word-for-word.
- **Formulas:** use `+` to join slots and `[Square Brackets]` to mark fill-in slots, e.g.
  `"你觉得 + [Noun] + 怎么样？"`.
- **IDs:** unique, lowercase, pinyin-based, no spaces (e.g. `"yifangmian_lingyifangmian"`).

---

## 7. UI behavior the content must respect (so cards stay compact)

The canvas splits each card's `structures` into two groups at render time:

```ts
const baseStructures        = card.structures.filter((s) => !s.name.startsWith("Integration"));
const integrationStructures = card.structures.filter((s) =>  s.name.startsWith("Integration"));
```

- Base structures render immediately.
- Integration structures are hidden until the user clicks
  **"▸ Show N chunk combinations"**. This keeps a vocab card compact even when there are dozens of
  chunk integrations. This is exactly why the `Integration:` prefix is mandatory for cross-referenced
  examples — it is what makes them collapsible.

Other UI facts (don't break these):
- The card header shows the Hanzi large and the pinyin tiny/dim (intentional — so the learner can't
  easily "cheat" by reading pinyin). Keep `word` = Hanzi and `pinyin` = romanization.
- Chinese example sentences render at ~18px for readability.
- Each card has a ✕ delete button (removes from session state only; to delete permanently you must
  remove the card object from `INITIAL_CARDS` in the file).

---

## 8. Step-by-step: add a new VOCABULARY word

1. Choose an `id`, `word` (Hanzi), `pinyin` (tone marks), `english` gloss, and a non-chunk
   `partOfSpeech` (e.g. `"Verb"`, `"Noun / Verb"`, `"Adverb"`).
2. Write the `"Standard Usage"` structure (Step A).
3. Run the naturalness filter against every chunk card (Steps B–C).
4. Append an `Integration: …` structure for each chunk that passes (Step D).
5. Insert the new `Flashcard` object into the `INITIAL_CARDS` array.
6. Verify the canvas still builds (the sidecar `chunking-chinese.canvas.status.json` should read
   `{"status":"rendered"}`).
7. Tell the learner which chunks were used vs skipped (Step E).

## 9. Step-by-step: add a new CHUNK

1. Choose an `id`, `word` (the chunk text, e.g. `"一方面… 另一方面…"`), `pinyin`, `english`.
2. Set `partOfSpeech` to one of `"Phrase"`, `"Sentence Frame"`, or `"Conjunction Pattern"`.
3. Add 1–3 base structures showing common uses of the chunk (no `Integration:` prefix — chunks don't
   reference other chunks).
4. Insert into `INITIAL_CARDS`.
5. (Optional) Offer to retrofit existing vocab words against this new chunk (Section 4, "Retrofitting").

---

## 10. Worked example (the `考试` card)

```ts
{
  id: "kaoshi",
  word: "考试",
  pinyin: "kǎo shì",
  english: "exam / to take a test",
  partOfSpeech: "Noun / Verb",            // -> Vocabulary tab
  structures: [
    {
      name: "Standard Usage",             // base: always visible
      formula: "准备 / 参加 + 考试",
      chinese: "我明天要参加[考试]。",
      pinyin: "Wǒ míng tiān yào cān jiā kǎo shì.",
      english: "I have to take an exam tomorrow.",
    },
    {
      name: "Integration: Ask for Opinions",   // collapsed; pairs with 你觉得……怎么样？
      formula: "你觉得 + [考试] + 怎么样？",
      chinese: "你觉得今天的[考试]怎么样？",
      pinyin: "Nǐ jué de jīn tiān de kǎo shì zěn me yàng?",
      english: "What did you think of today's exam?",
    },
    {
      name: "Integration: Recalling Past Events", // pairs with 如果我没记错的话
      formula: "如果我没记错的话，+ [关于考试的细节]",
      chinese: "[如果我没记错的话]，[考试]是下个星期一。",
      pinyin: "Rú guǒ wǒ méi jì cuò de huà, kǎo shì shì xià gè xīng qī yī.",
      english: "If I remember correctly, the exam is next Monday.",
    },
    {
      name: "Integration: Conflicting Feelings",  // pairs with 一方面… 另一方面…
      formula: "一方面 + 想[考试]，另一方面 + [顾虑]",
      chinese: "[一方面]我想快点考完[考试]，[另一方面]我又觉得还没准备好。",
      pinyin: "Yì fāng miàn wǒ xiǎng kuài diǎn kǎo wán kǎo shì, lìng yī fāng miàn wǒ yòu jué de hái méi zhǔn bèi hǎo.",
      english: "On one hand I want to get the exam over with quickly, but on the other hand I feel like I haven't prepared enough.",
    },
  ],
},
```

Note how `考试` integrates with **all three** current chunks because the word naturally fits each.
A different word might only fit one or two — apply the naturalness filter (Section 4, Step C) every time.

---

## 11. Current content snapshot (may drift as the learner adds more)

**Chunks (🧩):**
- `如果我没记错的话` — "if I remember correctly" (Phrase)
- `你觉得……怎么样？` — "what do you think of…?" (Sentence Frame)
- `一方面… 另一方面…` — "on one hand… on the other hand…" (Conjunction Pattern)

**Vocabulary (📚):**
- `才` (cái) — "not until / only then" (Adverb)
- `临时` (lín shí) — "last-minute / temporary" (Adjective)
- `考试` (kǎo shì) — "exam / to take a test" (Noun / Verb)

Always re-read the actual `INITIAL_CARDS` array in `chunking-chinese.canvas.tsx` for the live list —
this snapshot is only a convenience.

---

## 12. Learner profile (context for tone & difficulty)

- Studying around **HSK 3** level.
- Prefers explanations that connect new grammar to **chunks/sentence frames** already learned.
- Wants **natural, daily-use** Mandarin — not textbook-stiff or forced sentences.
- Values understanding *why* a structure works (e.g. word order, the 是…的 emphasis frame, how
  adverbs sit directly before the verb/adjective they modify).
