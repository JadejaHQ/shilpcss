---
name: shilpcss-baseline
description:
  "Use when helping application developers use Shilp CSS Baseline from the beta branch: configure
  SCSS, use Baseline plugins and mixins, integrate a framework, run the optimizer, or troubleshoot
  styles."
user-invocable: true
metadata:
  author: Pradipsinh Jadeja
  source: https://github.com/JadejaHQ/shilpcss/blob/main/src/cli/skills/shilpcss-baseline/SKILL.md
  version: 1.0.0-beta.6
---

# Shilp CSS Baseline for Application Developers

Help developers use Shilp CSS and its Baseline dataset in their own applications. The current beta
build is installed from the GitHub `beta` branch, not the npm registry. Do not treat package
consumers as contributors to the Shilp CSS repository.

## Start with the User's Context

- Ask which Shilp CSS version and framework they use only when it affects the answer. Do not assume
  the latest repository state matches their installed package.
- Check the user's existing framework setup and styles before suggesting changes. Adapt the examples
  instead of replacing their configuration wholesale.
- Shilp CSS is beta and its README is a practical introduction, not a complete API reference. Be
  explicit when a detail needs verification against the installed version.
- Use [Shilp CSS `README.md`](https://github.com/JadejaHQ/shilpcss/blob/main/README.md) for
  additional context.

## Requirements and Model

- Shilp CSS is distributed from the GitHub `beta` branch, not the npm registry. Install the package
  with a GitHub dependency and pin or update the tag or resolved commit through the package
  lockfile.
- Shilp CSS is authored in SCSS. Users need basic SCSS syntax, nesting, `@use`, mixins with
  `@include`, functions, and arguments including optional arguments. It is not a class-only CSS
  framework.
- The package requires Node.js 24 or newer and uses `sass-embedded` for SCSS compilation.
- The engine provides styling logic. Plugins provide property, value, selector, component, and theme
  data. Baseline is the official starting dataset.
- The project follows Baseline Widely Available: Chrome `119`, Edge `119`, Firefox `128`, and Safari
  `17.5`. Lightning CSS can add supported prefixes and transforms, but cannot add browser
  implementation support.
- The project uses cascade layers to order styles. Help users put their project styles in the
  intended layer rather than recommending specificity workarounds by default.

## Baseline Data Is Authoritative

Shilp CSS is not Tailwind CSS. Similar utility names or familiar concepts do not establish a 1:1
mapping, behavior, availability, or syntax. Never infer a Shilp utility from a Tailwind class or
claim Tailwind compatibility unless the installed Shilp CSS version's plugin data explicitly
confirms it.

When answering about a utility, selector, property, value, component, or theme:

1. Check the Baseline plugin data for the exact entry and version in use.
2. Explain only the behavior supported by that data and the mixin implementation.
3. If an entry cannot be confirmed, say so and ask the user to verify their installed version or
   provide the relevant source; do not invent a mapping.

## Installation and Setup

For pnpm, install the current beta build and the framework's Sass compiler:

```sh
pnpm add -D "github:JadejaHQ/shilpcss#v1.0.0-beta.6" sass-embedded
```

The beta branch contains the built `dist` package. Git dependencies are pinned to a resolved commit
in the lockfile, so update the dependency to pick up a newer beta build. Shilp CSS installs its
optimizer runtime dependencies automatically. If the Vite config selects
`transformer: "lightningcss"`, install `lightningcss` directly for Vite as well.

The common SCSS setup has three parts:

1. `shilp.system.scss` configures global system values through `shilpcss/plugins/baseline/system`.
   It can extend.
2. `shilp.data.scss` configures properties, values, selectors, and components through
   `shilpcss/plugins/baseline/data`; it can extend.
3. The main stylesheet loads both configs, imports Baseline styles, and orders reset, theme,
   component, layout, app, utility and other layers.

Use the framework examples as references and tailor their output paths to the user's project:

- [Vite example](https://github.com/JadejaHQ/shilpcss/tree/main/examples/vite)
- [Next.js example](https://github.com/JadejaHQ/shilpcss/tree/main/examples/next)

## SCSS Usage

- Import the public API with `@use "shilpcss" as *;` in SCSS files that call Shilp CSS mixins or
  functions.
- Named mixins such as `flex("dir-col")` and `text("size-xl")` select the intent through the mixin
  name. The generic `intent()` mixin takes the intent name first.
- `for()` and `use()` are both mixins with different dispatch rules. `for()` resolves configured
  selector variants, or selector functions when arguments are supplied. `use()` applies a mixin
  selected from `selectors-mixins`; that mixin determines the output. Baseline examples include
  `screen` and `parent`, but these are not an exhaustive definition of `use()`.
- Keep full, statically visible class names when PurgeCSS is enabled. Include the relevant built
  HTML and JavaScript in the optimizer's `shilpConfig.content` glob; avoid dynamically concatenating
  class names.
- Baseline theming is class-based: it uses `color-scheme: light;` by default and switches to `dark`
  on `html.dark`; configure `light` or `dark` class explicitly with JavaScript because themes do not
  follow the operating-system preference automatically.
- During a runtime theme change, temporarily add `theme-switching` to `document.documentElement`
  before changing the active theme selector, and remove it after the new theme has rendered. The
  Baseline animation stylesheet disables transitions and animations on that root and its
  descendants. For a shadow root, use its host; adding the class only to `body` does not activate
  it.
- Include a viewport meta tag in the document head. Baseline layout behavior is class-based: use
  `layout-dynamic`, `layout-fixed`, `layout-fixed-scroll`, or `layout-safe-area` on `<html>` for the
  desired viewport behavior. Without a `layout-*` class, the default layout is almost identical as
  `layout-dynamic`. Use `layout` as base class with `scroll-layout`, and `no-scroll-layout` as
  assistive component classes where appropriate. Safe-area helpers are `safe-area-padding`,
  `safe-area-margin`, and `safe-area-inset`, with `safe-top`, `safe-right`, `safe-bottom`, and
  `safe-left` length values. A temporary `body { @include border("thick-2 rounded color-red"); }`
  can help inspect and compare layout boundaries.
- Configure mobile _pull-to-refresh_ with the system `pullToRefresh` value: `true`, `false`, or
  `"auto"` (_default_).
- Writing-mode classes use `rtl` or `ltr` on `<html>` with the matching `dir` attribute. Match
  RTL/LTR variants with `for("dir-rtl")` or `for("dir-ltr")` scss mixin.
- Baseline styles respect reduced motion and hanldes it automatically for duration, delay, iteration
  count, and scroll behavior. Focus uses `:focus-visible`, and hover applies only under
  `@media (hover: hover)`.
- Baseline defaults define `16px = 1rem`, and make `body` flex and full-size with overflow handling.

### Custom Config Values

- Quote values so Sass does not interpret them as colors, numbers, or lists. Quote keys that look
  like colors or numbers.
- Sass can interpret a parenthesized one-item list as a map. Use multiple list items or
  `arr.createOne(value)` when one item is required.
- Store color values as quoted `"L% C H"` strings.
- Capitalized `Oklch(#{theme("color-blue-600")})` can bypass Sass validation during interpolation.
  When purge or transform runs, the CLI lowercases `Oklch` in the output CSS.
- `obj.get()` uses native lookup by default. Pass `$native: false` to resolve paths through
  `DEFAULT` keys. `getConfig()` and `getSystemConfig()` use native lookup by default; `getVar()` and
  `getVarKey()` use Shilp lookup by default.
- Quote CSS string values such as `content` and Unicode `list-style-type`. For custom URL values,
  use Sass interpolation, for example `url(#{"/assets/icon.svg"})`; public-root or remote paths
  avoid relative assets being inlined as data URLs.

## Post-Build Optimizer

Run `shilpcss optimize --config <path>` after the framework build. The config requires
`shilpConfig.dist`; `shilpConfig.content` and `shilpConfig.css` globs are relative to that build
directory.

- Purge, transform, and compression are independently configurable.
- Purge requires matching content files. The CLI reports an error if no CSS matches, or if purge is
  enabled and no content files match.
- The CLI accepts an object-form PurgeCSS `shilpConfig.purge.safelist`; array-form safelists are
  rejected. Default safelists preserve `data-*`, `aria-*`, pseudo-classes, and pseudo-elements.
- Compression-only mode reads matched CSS and does not rewrite it. `shilpConfig.compression = true`
  reports estimated Gzip and Brotli sizes; `shilpConfig.compression.saveFiles = true` writes `.gz`
  and `.br` files.
- Saving compressed files does not enable HTTP compression. The user's server or CDN must be
  configured to serve them.
- When the CLI runs, disable framework CSS minification. so Shilp CSS can process the final CSS.
  Lightning CSS can transform supported syntax and add supported prefixes; it cannot provide
  universal browser support.

## Install the Agent Skill

- If the `shilpConfig.skills` option is omitted, the command does nothing.
- Set `shilpConfig.skills.destination` to an absolute path for the skills directory in the user's
  project. Make sure the destination folder exists.
- Use `shilpcss skills list` to list available skills and their latest version. It does not validate
  the skills' contents or the application's SCSS usage. Neither skills command optimizes CSS.
- Set `shilpConfig.skills.pick` to the packaged skill folder names to copy, such as
  `shilpcss-baseline`. Run `shilpcss skills install --config <path>`.
  - Each selected skill folder is copied into `shilpConfig.skills.destination` and matching files
    are overwritten; unselected folders are left untouched. Missing or empty selections do nothing.

## Response Style

- Prefer a small working example adapted to the user's framework and version.
- Separate required setup from optional optimizer features.
- Explain caveats next to the feature they affect. Do not imply Shilp CSS hides SCSS or that the
  beta README covers every API.
- Do not suggest changes to Shilp CSS internals when the user is asking how to use the package.
  Escalate a suspected library defect separately from application-level setup.
