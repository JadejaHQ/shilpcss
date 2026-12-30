---
name: shilpcss-baseline
description:
  "Use when helping application developers use Shilp CSS Baseline from the beta branch: configure
  SCSS, use Baseline plugins and mixins, integrate a framework, run the optimizer, or troubleshoot
  styles."
user-invocable: true
metadata:
  author: Pradipsinh Jadeja
  source: https://github.com/JadejaHQ/shilpcss/blob/main/src/skills/shilpcss-baseline/SKILL.md
  version: 1.0.0-beta.7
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

Shilp CSS is not Tailwind CSS. Similar names or familiar concepts do not establish a 1:1 mapping,
behavior, availability, or syntax. Do not infer a Shilp CSS utility from Tailwind CSS or claim
compatibility without confirming the installed plugin data.

Intent utilities, components and their utilities, selector mixins, and selector variants are all
part of the static, explicitly defined dataset. Some entries may be derived from system
configuration or generated inside plugin data, but this does not make their names runtime-generated:
after configuration and plugin resolution, only entries present in the resulting data are valid. If a
user writes an intent, utility, component, selector, or variant that is not in the dataset, Shilp
CSS throws a fatal error. Do not invent fallbacks or silently transform the unsupported name.

When answering about a utility, selector, property, value, component, or theme:

1. Check the Baseline plugin data for the exact entry and version in use.
2. Explain only the behavior supported by that data and the mixin implementation.
3. If an entry cannot be confirmed, say so and ask the user to verify their installed version or
   provide the relevant source; do not invent a mapping.

## Installation and Setup

Install Shilp CSS from the GitHub beta branch:

```sh
pnpm add -D "github:JadejaHQ/shilpcss#v1.0.0-beta.7"
```

Shilp CSS provides its runtime dependencies, including `sass-embedded`. The beta branch contains the
built `dist` package. Git dependencies are pinned to a resolved commit in the lockfile, so update
the dependency to pick up a newer beta build.

The common SCSS setup has three parts:

1. `shilp.system.scss` configures global system values with the Baseline system plugin. Baseline
   exposes `radius`, `fullRadius`, and `gridCols`; all must be a positive integer.
2. `shilp.data.scss` configures properties, values, selectors, and components with the Baseline data
   plugin.
3. The main stylesheet loads both configs, imports the Baseline styles, and defines the cascade
   layers.

Use the framework examples as references and tailor their output paths to the user's project:

- [Vite example](https://github.com/JadejaHQ/shilpcss/tree/main/examples/vite)
- [Next.js example](https://github.com/JadejaHQ/shilpcss/tree/main/examples/next)

## SCSS Usage

- Import the public API with `@use "shilpcss" as *;` in SCSS files that call Shilp CSS mixins or
  functions.
- Named mixins such as `flex("dir-col")` and `text("size-xl")` select the intent through the mixin
  name. The generic `intent()` mixin takes the intent name first.
- Native Sass cannot dynamically create or invoke mixins. Every public mixin and wrapper function
  must be declared explicitly and statically. Utility values may come from data, but the mixin or
  function name itself must not be assembled dynamically. Reference
  [`main.scss`](https://github.com/JadejaHQ/shilpcss/blob/main/src/scss/main.scss) for static public
  mixins and [`theme.scss`](https://github.com/JadejaHQ/shilpcss/blob/main/src/scss/theme.scss) for
  static theme, color, and length wrappers.
- `for()` and `use()` are both mixins with different dispatch rules. `for()` resolves configured
  selector variants, or selector functions when arguments are supplied. `use()` applies a mixin
  selected from `selectors-mixins`; that mixin determines the output. Baseline examples include
  `screen` and `parent`, but these are not an exhaustive definition of `use()`.
- Keep full, statically visible class names when PurgeCSS is enabled. Include the relevant built
  HTML and JavaScript in the optimizer's `shilpConfig.content` glob; avoid dynamically concatenating
  class names.
- Be careful with generic component base class names. Baseline already provides names such as
  `container` and `layout`; applying one as the base class of a custom component can inherit or
  overlap existing styles. Prefer a component-specific base class, such as `card`, `popup`, or
  `search-form`.
- Always scope component styles to the component root class. For example, never define `.badge` as an independent
  root style inside an avatar component; use `.avatar .badge` so it cannot affect unrelated badges.
  If many components depend on a shared class, do not modify that class for one component. Add a
  component-specific modifier class instead, such as `avatar_badge`, and style `.avatar .avatar_badge`.
  A parent state may control its child styles, for example `.avatar:hover .avatar_badge`, but keep that
  relationship inside `.avatar` and scope every descendant selector to the component.
- Baseline theming is class-based: it uses `color-scheme: light;` by default and switches to `dark`
  on `html.dark`; configure `light` or `dark` class explicitly with JavaScript because themes do not
  follow the operating-system preference automatically.
- During a runtime theme change, add `theme-switching` to `document.documentElement` before changing
  the active theme selector. Remove it after the new theme renders. For a shadow root, add the class
  to the host instead of `body`.
- Include a viewport meta tag in the document head. Baseline layout behavior is class-based; add the
  appropriate layout class to `<html>`.
- The layout system provides `layout`, `scroll-layout`, and `no-scroll-layout` classes, plus
  safe-area spacing and positioning helpers. Reference the
  [length values](https://github.com/JadejaHQ/shilpcss/blob/main/src/scss/plugins/baseline/data/theme/values/length.scss)
  and
  [safe-area variables](https://github.com/JadejaHQ/shilpcss/blob/main/src/scss/plugins/baseline/styles/variables.scss).
- A temporary `body { @include border("thick-2 rounded color-red"); }` can help inspect and compare
  layout boundaries.
- Configure mobile pull-to-refresh with the system `pullToRefresh` value: `true`, `false`, or
  `"auto"` (the default).
- Writing modes use `rtl` or `ltr` on `<html>` with the matching `dir` attribute. Use
  `for("dir-rtl")` or `for("dir-ltr")` for RTL/LTR variants.
- Baseline styles respect reduced motion and handle it automatically for duration, delay, iteration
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
- Do not prefix custom CSS functions directly with a negative sign. `-var(...)` and `-calc(...)` are
  invalid CSS values. Use `calc(var(...) * -1)` or `calc(calc(...) * -1)` instead.
- Do not update base styles casually. A base change affects every component that depends on it. For example,
  Baseline SVG elements default to `16px`, and components are built around that size.

## Post-Build Optimizer

Run `shilpcss optimize --config <path>` after the framework build. `--config` is required. The
config requires `shilpConfig.dist`; `shilpConfig.content` and `shilpConfig.css` globs are relative
to that build directory.

Purge, transform, and compression are independent options:

- Purge requires matching CSS and content files. The CLI reports an error if either kind of file is
  missing. PurgeCSS removes only selectors unsupported by the built content it receives.
- Keep complete class names as static strings in built HTML and JavaScript. Avoid runtime
  concatenation such as `` `card-${name}` `` because PurgeCSS cannot infer the final selector.
- The CLI accepts an object-form PurgeCSS `shilpConfig.purge.safelist`; array-form safelists are
  rejected. Built-in defaults preserve `data-*`, `aria-*`, pseudo-classes, and pseudo-elements.
  CSS variables, keyframes, and `@font-face` rules are enabled for the purge pass.
- Compression-only mode reads matched CSS and does not rewrite it. `shilpConfig.compression = true`
  reports estimated Gzip and Brotli sizes; `shilpConfig.compression.saveFiles = true` writes `.gz`
  and `.br` files.
- Saving compressed files does not enable HTTP compression. The user's server or CDN must be
  configured to serve them.
- When the CLI runs, disable framework CSS minification so Shilp CSS can process the final CSS.
  Lightning CSS runs after purge, minifies retained CSS, and transforms it for the configured target.
  Its default target is `baseline widely available on 2027-02-01`; it also supports Vue and Angular
  deep selector combinators. Lightning CSS can add supported prefixes and syntax transforms, but it
  cannot provide browser support that is not implemented by the target browser.

## Install the Agent Skill

- This skill is source documentation, not an application dependency or a CLI-managed package.
- Open this file in the repository and copy `SKILL.md` into the skill directory used by your coding
  tool.
- Shilp CSS does not provide CLI commands for listing or copying skills.

## Response Style

- Prefer a small working example adapted to the user's framework and version.
- Separate required setup from optional optimizer features.
- Explain caveats next to the feature they affect. Do not imply Shilp CSS hides SCSS or that the
  beta README covers every API.
- Do not suggest changes to Shilp CSS internals when the user is asking how to use the package.
  Escalate a suspected library defect separately from application-level setup.
