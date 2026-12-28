---
name: shilpcss
description:
  "Use when contributing to Shilp CSS itself: SCSS engine, plugins, Baseline data, CLI
  implementation, examples, tests, package changes, documentation, debugging, or code review."
user-invocable: true
metadata:
  author: Pradipsinh Jadeja
  version: 1.0.0-beta.7
  source: https://github.com/JadejaHQ/shilpcss/blob/main/.github/skills/shilpcss/SKILL.md
---

# Shilp CSS Contributor

This skill is for developing the Shilp CSS library in this repository. Shilp CSS is currently
distributed to application developers from the GitHub `beta` branch, not the npm registry; consumer
setup is downstream work. For application-level usage help, use the separate Baseline consumer skill
at `src/cli/skills/shilpcss-baseline/SKILL.md`.

Treat the current source, types, and package metadata as authoritative. Verify details there when
behavior may have changed.

Use [`README.md`](../../../README.md) for additional context.

## Project model

- Shilp CSS is distributed to application developers from the GitHub `beta` branch, not the npm
  registry. Release updates require the GitHub tag/ref/build to be kept in sync.
- Shilp CSS is an intent-first styling engine built with SCSS. Check `package.json` for its current
  release version and runtime requirements.
- The engine provides styling logic. Plugins provide property, value, selector, component, and theme
  data. The Baseline plugins are the official starting dataset.
- Basic SCSS knowledge is required: syntax, nesting, `@use`, mixins and `@include`, functions, and
  arguments including optional arguments.
- The browser target follows Baseline Widely Available: Chrome `119`, Edge `119`, Firefox `128`, and
  Safari `17.5`. Lightning CSS transforms supported syntax and prefixes, but cannot add missing
  browser support. Preserve the README's Safari caveats for `::selection`, `inert`, and frozen/state
  selectors.
- Consumers install the built package with `github:JadejaHQ/shilpcss#v1.0.0-beta.7`. Keep the built
  `dist` output available on that branch. This repository's `src/` is the library and CLI source,
  not an application using the package.
- Keep release-version references in sync with `package.json`, including skill metadata, GitHub
  install refs, documentation, and examples.
- GitHub dependency installs do not update automatically. Keep the build/ref aligned and document
  when consumers need to reinstall or update.

## Source map

- `src/scss/main.scss`: public SCSS mixins and functions such as `intent`, `for`, `use`, `theme`,
  `getConfig`, and intent-specific mixins.
- `src/scss/config/`: system and data config entry points.
- `src/scss/lib/utils/`: SCSS helpers, including object lookup and list handling.
- `src/scss/plugins/baseline/`: official system, data, and default styles.
- `src/cli/`: CLI commands, shared config loading, resolvers, optimizer stages, and reporting.
- `src/cli/skills/`: consumer-facing skills that are packaged for the
  `shilpcss skills install --config <path>` and `shilpcss skills list` commands.
- `examples/vite/` and `examples/next/`: downstream consumer applications and framework
  integrations.

## SCSS and configuration rules

- Use `@use "shilpcss" as *;` in SCSS files that call the public mixins or functions.
- Named mixins such as `flex("dir-col")` and `text("size-xl")` choose the intent through the mixin
  name. The generic `intent()` mixin takes the intent name as its first argument.
- `for()` and `use()` are both mixins with different dispatch rules. `for()` resolves configured
  selector variants, or selector functions when arguments are supplied. `use()` resolves and applies
  a mixin from `selectors-mixins`, passing the configured theme and arguments. The selected mixin
  defines the output; do not describe `use()` as limited to a fixed set of contexts.
- `shilp.system.scss` configures system values. Baseline exposes `radius`, `fullRadius`, and
  `gridCols`; all must be a positive integer. `shilp.data.scss` configures the data and may
  extend the system config. Follow the examples' `plugins.resolve()` shape.
- Sass can parse a parenthesized single-item list as a map. Use multiple list items, a trailing
  comma, or `arr.createOne(value)` when a one-item list is required.
- Quote config values so Sass does not interpret them as colors, numbers, or lists. Quote keys that
  look like colors or numbers.
- Store color values as quoted `"L% C H"` strings. Capitalized `Oklch(...)` can bypass Sass
  validation when interpolating `theme(...)`; the CLI lowercases `Oklch` when purge or transform is
  enabled.
- Baseline theming is class-based: it uses `color-scheme: light;` by default and switches to `dark`
  on `html.dark`; configure `light` or `dark` class explicitly with JavaScript because themes do not
  follow the operating-system preference automatically.
- The Baseline animation stylesheet disables transitions and animations while `theme-switching` is
  on `html` or a shadow host. Application code must add the class before changing theme state and
  remove it after the updated theme renders.
- Baseline layout behavior is class-based. Layout classes select viewport modes on `html`; `layout`,
  `scroll-layout`, and `no-scroll-layout` provide reusable structure. Safe-area values and dynamic
  viewport lengths are defined in the
  [length data](../../../src/scss/plugins/baseline/data/theme/values/length.scss) and
  [CSS variables](../../../src/scss/plugins/baseline/styles/variables.scss).
- `pullToRefresh` accepts `true`, `false`, or `"auto"` (the default).
- Writing modes use `rtl`/`ltr` classes and matching `dir` attributes.
- Reduced motion, `:focus-visible`, and `@media (hover: hover)` belong to the default styles, not
  application specificity rules.
- A temporary `body { @include border("thick-2 rounded color-red"); }` helps inspect and compare
  layout boundaries.
- Baseline default styles define `16px = 1rem`, and make `body` flex and full-size with overflow
  handling.
- `obj.get()` uses native lookup by default (`$native: true`). Pass `$native: false` to resolve
  paths through `DEFAULT` keys.
- `getConfig()` and `getSystemConfig()` use native lookup by default. `getVar()` and `getVarKey()`
  use Shilp lookup by default.
- `getConfig()` and `getSystemConfig()` report an error only when a resolved value is `null`. Falsy
  values are valid config values.

## Consumer CLI boundary

- `shilpcss optimize --config <path>` is a consumer command; `--config` is required. It runs after
  an application framework's build; its `dist` points to that application's output, not this library
  repository's build output. In this repository, use an example application or an isolated fixture
  when testing optimizer behavior.
- `shilpcss skills install --config <path>` is also a consumer command. It copies selected packaged
  skills to the absolute destination configured by the application; the destination folder must
  exist. Matching files are replaced, unselected folders are untouched, and missing or empty
  selections do nothing. Neither skills command runs the optimizer.
- `shilpcss skills list` lists the available skills and their latest version. It does not validate
  the skills' contents or the application's SCSS usage.
- When changing CLI behavior, follow the current structure: `src/cli/lib/config.ts` loads the config
  file; `src/cli/resolvers/` validates and resolves command-specific options; command files perform
  the operation.
- Purge, transform, and compression are independently configurable.
- Purge needs matching CSS and content files. Missing matches are reported as CLI errors.
- The PurgeCSS safelist accepts object form only. Preserve the built-in defaults for `data-*`,
  `aria-*`, pseudo-classes, and pseudo-elements, plus the commented regex alternative in the purge
  stage.
- Compression-only mode reads matched CSS, reports compressed sizes, and may write `.gz` and `.br`
  files without rewriting the CSS.
- Saving compressed files does not configure a consumer's server or CDN to serve them.
- Keep byte statistics based on actual input and output buffers. Check stage ordering before
  changing how stats are combined.

## Working in this repository

- Reuse the repository's Sass, TypeScript, CLI, resolver, and formatting patterns. Make only
  task-scoped changes.
- Preserve meaningful comments and upstream documentation links; they often explain behavior or
  limitations.
- Keep consumer examples representative of installed GitHub beta branch usage. Do not silently
  convert their package dependencies to local or workspace dependencies.
- Root checks are `pnpm check` and `pnpm build`. Run focused checks appropriate to the change;
  report unrun or blocked checks plainly.

## Beta release checklist

Shilp CSS is distributed through GitHub branches, so source control normally excludes `dist`. Keep
`dist/` in `.gitignore` on the main development history and only add built output when preparing a
distribution branch such as `beta`.

Stop at the first failure:

- [ ] Package and documentation versions match.
- [ ] GitHub tag and beta branch references match.
- [ ] Vite and Next example refs match the release.
- [ ] `pnpm check` passes.
- [ ] `pnpm build` passes.
- [ ] Isolated Vite and Next builds pass.
- [ ] CLI list/install/optimize commands pass.
- [ ] No unrelated changes remain.

When ready to publish a beta build:

- [ ] Confirm the distribution branch, currently `beta`, already contains all intended changes from
      the main branch.
- [ ] Create a temporary release branch from the prepared distribution branch.
- [ ] On that release branch, run `pnpm prepare:publish` to build and add `dist/` to source control.
- [ ] Verify `dist/` contains the CLI, SCSS, types, and skills.
- [ ] Complete every release checklist item again on the release branch.
- [ ] Commit the build as `chore: add v1.0.0-beta.N build`.
- [ ] Merge the release branch into `beta`.
- [ ] Create the matching `v1.0.0-beta.N` tag on the merged release commit.
- [ ] Push `beta` and the tag to GitHub.
