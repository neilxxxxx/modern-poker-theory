# Bilingual Chinese Support Design

## Goal

Add full English/Chinese language support to MPT Academy while preserving the existing English course and progress model. The application should default to the user's browser language when no preference has been saved: Chinese for `zh-*` browsers, English otherwise.

## Scope

The bilingual version covers:

- Global UI copy: navigation, landing page, dashboard, lesson pages, quiz flow, tools, progress, and reference glossary.
- Course data for all 10 modules: module titles, taglines, week labels, lesson titles, lesson sections, tables, callouts, key points, scenarios, formula labels where textual, and key terms.
- Quiz data for all modules: prompts, options, explanations, hints, units, and board-classification helper text.
- Badge and level labels where user-facing.
- README bilingual note if useful, but README is not part of runtime language switching.

Poker notation, card symbols, formula variables, and common abbreviations stay stable across languages: `BTN`, `SB`, `BB`, `EV`, `GTO`, `MDF`, `AKs`, `AKo`, suits, ranks, and mathematical symbols.

## Translation Style

Chinese content uses professional Chinese with English terminology in parentheses, especially for concepts learners will encounter in English poker material.

Examples:

- 范围（range）
- 底池赔率（pot odds）
- 期望值（EV）
- 最小防守频率（MDF）
- 求解器（solver）
- 剥削型打法（exploitative play）

First appearances should favor Chinese plus the English term. Repeated appearances can use the Chinese term alone when the meaning is clear, while short abbreviations such as GTO, EV, MDF, BTN, and BB may remain unchanged.

## Architecture

Implement a lightweight locale layer instead of adding a full i18n library.

- Add a `LocaleProvider` and hook that expose:
  - current locale: `en | zh`
  - setter for manual language switching
  - helper access to UI copy if useful
- Locale resolution order:
  1. saved `localStorage` preference
  2. browser language: `zh-*` → `zh`
  3. fallback → `en`
- Add a language switcher to the navbar.
- Persist manual language changes to `localStorage`.

This avoids a new dependency and keeps the implementation aligned with the project's current static React/Vite architecture.

## Content Organization

Keep stable data IDs and separate user-facing language content.

Recommended structure:

- English source data remains the baseline.
- Add Chinese data with the same module, lesson, quiz, badge, and term IDs.
- Export helpers that return localized data based on the active locale.
- Move hard-coded UI strings into an `en`/`zh` copy table or localized constants.

Progress continues to use existing stable IDs such as `module1`, `module1-lesson1`, quiz question IDs, badge IDs, and completed lesson IDs. This means English and Chinese share the same progress state.

## Data Flow

Pages and components should no longer directly assume one English data source for user-facing content.

- Dashboard reads localized modules.
- Lesson pages use localized module and lesson content.
- Quiz pages use localized quiz data.
- Reference glossary derives terms from localized module key terms.
- Progress and badges read localized display labels while preserving stored IDs.
- Tools use localized labels and descriptions while keeping calculations unchanged.

## UI Behavior

- On first visit, Chinese browser users see Chinese; other users see English.
- Users can switch language from the navbar at any time.
- Language changes should immediately update visible copy without resetting progress.
- Saved language preference should override browser language on future visits.
- Routes remain unchanged; this is not a `/zh/...` route split.

## Error Handling

- If a localized data lookup is missing, fall back to English for that item rather than breaking the page.
- Unknown module IDs continue to show the existing not-found state, localized by active language.
- Data IDs must remain stable so progress and quiz history are not invalidated by translation changes.

## Testing Plan

Run automated and manual checks:

- `npm run build` for TypeScript and production build validation.
- Start the Vite app locally.
- Verify first-load language selection with no saved preference.
- Verify manual language switching and persistence after refresh.
- Check representative pages in both languages:
  - landing page
  - module dashboard
  - lesson page
  - quiz page
  - tools page
  - progress page
  - reference glossary
- Verify progress is shared between English and Chinese.
- Check Chinese long text in buttons, cards, tables, and quiz answers for overflow or awkward wrapping.

## Out of Scope

- Additional languages beyond English and Chinese.
- Separate localized URLs such as `/zh/learn`.
- Server-side rendering or backend language negotiation.
- Machine translation at runtime.
- Reworking course progression or quiz scoring.
