# Agent notes for MyDebt

Guidance for AI agents working in this repository.

## Frontend styling

- **No magic colour constants.** Never hard-code a colour literal (e.g. `#6366f1`,
  `rgb(99, 102, 241)`) in a component. Define it once as a design token and
  reference the token everywhere.
  - CSS consumers: declare the token in [`web/src/styles/app.css`](web/src/styles/app.css)
    on `:root` (e.g. `--app-accent`) and use `var(--app-accent)` in component
    `<style>` blocks.
  - The Vuetify theme (`web/src/plugins/vuetify.js`) needs the literal in JS; keep
    the `ACCENT` constant there in sync with the matching CSS token.
- **Do not use Vuetify's runtime `--v-theme-*` variables in authored CSS.** They
  are injected at runtime, so the IDE cannot resolve them and flags
  "Cannot resolve custom property". Use a project-defined token from `app.css`
  instead.
- **Styling Vuetify's internal classes** (`v-btn__content`, `v-tab--selected`, …)
  in a scoped `<style>` block is valid, but the IDE flags them as
  "Selector … is never used" because they are not in the component template.
  That is a false positive — add `/*noinspection CssUnusedSymbol*/` on the line
  above the rule rather than deleting it.
- When you add a new reused colour/spacing value, add it as a token rather than
  repeating the literal.
