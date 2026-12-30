# Shilp CSS

_An intent-first styling engine._

<br />

## Project Overview

Shilp CSS has three main parts:

- **SCSS engine:** Describe styles with SCSS selectors, mixins, and functions.
- **Plugins:** Add property, value, selector, and component data for those APIs.
- **Optimization CLI:** Optionally optimize compiled CSS after your framework build.

<br />

## README Scope

- **Purpose:** Introduce the project and provide a practical trial setup.
- **Reference:** This is not a complete API reference. Use the examples and source for more detail.
- **Future documentation:** A full documentation site depends on community interest.

<br />

## AI Agent Skills

Shilp CSS provides skills for application developers and contributors.

### Application Developers

The
[Shilp CSS Baseline skill](https://github.com/JadejaHQ/shilpcss/blob/main/src/skills/shilpcss-baseline/SKILL.md)
helps coding agents use Shilp CSS in applications. Shilp CSS has skills available in the source, but
the CLI does not list or install them. Open the skill file and copy/paste it into the skill folder
used by your coding tool.

### Contributors

The
[contributor skill](https://github.com/JadejaHQ/shilpcss/blob/main/.github/skills/shilpcss/SKILL.md)
covers this repository's source and development conventions.

<br />

## Before You Start

- **Basic SCSS is required.** Know the syntax, nested rules, `@use`, mixins with `@include`,
  functions, and required or optional arguments. You do not need to be an expert, but Shilp CSS does
  not hide SCSS from you.
- **New to SCSS?** Start with the [Sass guide](https://sass-lang.com/guide/) before trying Shilp
  CSS.
- **Node.js 24 or newer is required.**
- **Shilp CSS is in beta.** The project is still being tested and improved.
- **HMR can be slow**, especially on lower-end hardware.
- **Browser limitations:** Check [Browser Compatibility](#browser-compatibility) before using
  affected features.

<br />

## Contents

- [Project Overview](#project-overview)
- [README Scope](#readme-scope)
- [AI Agent Skills](#ai-agent-skills)
- [Before You Start](#before-you-start)
- [Quick Look](#quick-look)
- [Setup](#setup)
- [Writing Shilp CSS](#writing-shilp-css)
- [Architecture](#architecture)
- [Browser Compatibility](#browser-compatibility)
- [Official Plugins and Default Styles](#official-plugins-and-default-styles)
- [Mixins, Functions, and Modules](#mixins-functions-and-modules)
- [CLI](#cli)
- [Examples](#examples)
- [Contributing](#contributing)
- [License](#license)

<br />

## Quick Look

You write normal SCSS selectors and use mixins to express styling intent:

```scss
@use "shilpcss" as *;

.card {
  @include flex("dir-col");
  @include space("gap-4 p-4");

  h2 {
    @include text("size-xl thick-6");
  }
}
```

The core engine has no built-in design dataset. The official Baseline plugins provide the common
properties, values, selectors, and styles used in the setup below.

<br />

## Browser Compatibility

**Target:** Shilp CSS follows
[Baseline Widely Available](https://developer.mozilla.org/en-US/docs/Glossary/Baseline/Compatibility).

**Minimum versions in the baseline data:**

| Browser | Version | Released     |
| :------ | :------ | :----------- |
| Chrome  | 119     | Oct 31, 2023 |
| Edge    | 119     | Nov 2, 2023  |
| Firefox | 128     | Jul 9, 2024  |
| Safari  | 17.5    | May 13, 2024 |

**Prefixing and transforms:** When enabled, the CLI uses Lightning CSS to transform CSS for the
configured browser target and add supported vendor prefixes.

**Browser support:** Transforms cannot add support for features a browser does not implement. Review
the known Safari limitations below before relying on those features:

- On iOS, `::selection` or `@include for("text-selection") { ... }` are unsupported.
- Page search (`Cmd+F`) may not work with the `inert` attribute or
  `@include for("state-frozen") { ... }`.

<br />

## Setup

The steps below configure the official Baseline plugins and the optional optimization CLI.

### 1. Install

```sh
pnpm add -D "github:JadejaHQ/shilpcss#v1.0.0-beta.7"
```

Shilp CSS is currently installed from the GitHub `beta` branch, not the npm registry. The package
manager lockfile pins the resolved commit; update the Git dependency to move to a newer beta build.

### 2. Configure the styles

Shilp CSS has two config files:

- `shilp.system.scss` configures global system values.
- `shilp.data.scss` configures properties, values, selectors, and components. It can use the system
  config.

**Sass list note:** Sass can interpret a parenthesized single-item list as a map. The `plugins` list
below includes an empty item to keep it a list. For a one-item list, use `arr.createOne(value)` from
`shilpcss/lib/utils/arr`.

```scss
/* file: `/src/styles/shilp.system.scss` */

@use "shilpcss/lib/plugins";
@use "shilpcss/plugins/baseline/system" as shilpcssSystem;

/* ========================================================== */

$config: plugins.resolve(
  (
    name: "my-project-system",

    plugins: (
      (),
      shilpcssSystem.$plugin
    ),

    extend: ()
  )
);
```

The Baseline system config exposes `radius`, `fullRadius`, and `gridCols`. `fullRadius` defaults to
`"auto"`: a zero `radius` produces `0`, and a non-zero `radius` produces `9999px`. Set a CSS length
explicitly to override it. all must be a positive integer.

```scss
/* file: `/src/styles/shilp.data.scss` */

@use "shilpcss/lib/plugins";
@use "shilpcss/plugins/baseline/data" as shilpcssData;

/* ========================================================== */

$config: plugins.resolve(
  (
    name: "my-project-data",

    plugins: (
      (),
      shilpcssData.$plugin
    ),

    extend: ()
  )
);
```

### 3. Create the main stylesheet

The main stylesheet has two jobs:

- Load the system and data configs.
- Order styles with cascade layers, then load your layout and application styles into their layers.

```scss
/* file: `/src/styles/main.scss` */

@use "sass:meta";

/* ========================================================== */

@use "./shilp.system" as shilpSystem;

@use "shilpcss/config/system" with (
  $config: shilpSystem.$config
);

/* ========================================================== */

@use "./shilp.data" as shilpData;

@use "shilpcss/config" with (
  $config: shilpData.$config
);

/* ========================================================== */

@layer reset, colors, vars, base, animate, components, layout, app, utilities;

/* ========================================================== */

@layer reset {
  @include meta.load-css("shilpcss/plugins/baseline/styles/reset.css");
}

@layer colors {
  @include meta.load-css("shilpcss/plugins/baseline/styles/colors");
  @include meta.load-css("shilpcss/plugins/baseline/styles/colors/dark");
}

@layer vars {
  @include meta.load-css("shilpcss/plugins/baseline/styles/variables");
}

@layer base {
  @include meta.load-css("shilpcss/plugins/baseline/styles/base");
}

@layer animate {
  @include meta.load-css("shilpcss/plugins/baseline/styles/animate");
}

@layer components {
  @include meta.load-css("shilpcss/plugins/baseline/styles/components");
}

// Add project layout styles to these layers as needed.
// @layer layout {
//   @include meta.load-css("./layout");
// }

// Add project app styles to these layers as needed.
// @layer app {
//   @include meta.load-css("./app");
// }

@layer utilities {
  @include meta.load-css("shilpcss/plugins/baseline/styles/utilities");
}
```

### 4. Configure the optimizer

Set up the optimizer in two steps:

- Create `shilp.config.js` (or `.ts`) at your project root.
- Pass the config path to the CLI in your build script. `--config` is required for `optimize`.

```js
/* file: `/shilp.config.js` */

import { join } from "node:path";

/** @type {import('shilpcss/types').ShilpCSSConfig} */
const shilpConfig = {
  // Absolute build folder path.
  dist: join(import.meta.dirname, "dist"),

  // Customize these paths for your framework. They are relative to the build folder.
  content: "**/*.{html,js}",
  css: "assets/**/*.css",

  // https://purgecss.com/configuration.html#options
  purge: true,

  // https://lightningcss.dev/docs.html
  transform: {
    // Adds prefixes, transforms, and minification. This is not magic browser support:
    // it cannot make every CSS feature work in every target browser.
    target: "baseline widely available on 2027-02-01"
  },

  // https://web.dev/articles/optimizing-content-efficiency-optimize-encoding-and-transfer#text_compression_with_compression_algorithms
  compression: {
    report: true,
    saveFiles: false
  }
};

export default shilpConfig;
```

- `shilpConfig.dist` must be an absolute path to an existing directory.

These globs match the Vite example. Next.js uses different build paths; see its
[optimizer config](https://github.com/JadejaHQ/shilpcss/blob/main/examples/next/shilp.config.js).

### 5. Run optimization after the build

Add the optimizer after your framework's build command:

```json
{
  "type": "module",
  "scripts": {
    "css:optimize": "shilpcss optimize --config ./shilp.config.js",

    "dev": "vite",
    "build": "vite build && pnpm css:optimize",

    "dev:nextjs": "next dev",
    "build:nextjs": "next build && pnpm css:optimize"
  }
}
```

Use the scripts and matching `shilp.config.js` for your framework. If both builds are in one
package, keep separate optimizer configs for their different output paths.

### 6. Configure your framework

The framework compiles SCSS with `sass-embedded`, provided by Shilp CSS.

If you use the Shilp CSS CLI:

- Run it after the framework build.
- Disable framework CSS minification so the CLI can process the final CSS.

The examples below show the relevant settings.

#### Vite

```js
/* file: `/vite.config.js` */

import { defineConfig } from "vite";

export default defineConfig({
  build: {
    minify: "oxc",
    cssMinify: false, // Shilp CSS CLI handles CSS minification after the build.
    target: "baseline-widely-available",
    emptyOutDir: true,
    outDir: "dist"
  },

  css: {
    transformer: "lightningcss",
    preprocessorOptions: {
      scss: {
        // This logger makes SCSS @debug output visible.
        logger: {
          debug: (message) => console.log("[SCSS DEBUG]", message)
        }
      }
    }
  }
});
```

#### Next.js

```js
/* file: `/next.config.js` */

/** @type {import('next').NextConfig} */
const nextConfig = {
  distDir: "dist",

  sassOptions: {
    implementation: "sass-embedded",
    logger: {
      // Makes SCSS @debug output visible.
      debug: (message) => console.log("[SCSS DEBUG]", message)
    }
  },

  experimental: {
    /* https://nextjs.org/docs/app/api-reference/next-config-js/useLightningcss */
    useLightningcss: true
  }
};

export default nextConfig;
```

<br />

## Writing Shilp CSS

Import Shilp CSS in each SCSS file that uses its mixins or functions. Keep the normal selector
structure, then describe the styles through mixin arguments:

```scss
@use "shilpcss" as *;

.card {
  @include parent("init");
  --cq-id: my-card;

  @include flex("dir-col expand");
  @include space("gap-2 p-4");

  .h2 {
    @include text("color-sky-600 size-2xl thick-7");

    @include use("parent", "my-card", "4xl") {
      @include text("size-h1");
    }
  }

  .btn {
    @include bg("color-primary");
    @include text("color-primary-fg");

    @include for("aria-disabled") {
      @include live("events-none");
      @include layout("opacity-60");
    }

    @include for("state-hover") {
      @include bg("color-primary/90");
    }

    @include for("theme-dark") {
      @include for("state-hover") {
        @include bg("color-primary/80");
      }
    }
  }
}
```

### Component Base Class Names and Scoping

Be careful when choosing generic class names while building components. Shilp CSS already provides
names such as `container` and `layout`; if a component uses one of these as its base class, the
component may inherit or overlap with the existing base styles. Choose a component-specific base
class, such as `card`, `popup`, or `search-form`, and apply lower-level Shilp CSS mixins to that
class instead.

Always scope component styles to the component class. Never define a shared child class as a root
style inside a component. For example, never write `.badge` as an independent root style inside an
avatar component; scope it as `.avatar .badge` instead. Scoping is required because it prevents
styles from affecting other components that use the same child class.

If many components depend on a shared class, do not modify that class for one component. Leave the
shared class unchanged and add a component-specific class to that component, then style from it. For
example, if `.badge` is a shared base used by many components, do not change `.badge` for an
avatar's badge. Render `<span class="badge avatar_badge">` and scope the avatar-specific styles as
`.avatar .avatar_badge`.

A parent state may control its child styles. Keep the state selector inside the component scope so
it applies only to descendants of that component:

```scss
.avatar {
  .badge {
    @include layout("opacity-70");
  }

  @include for("state-hover") {
    .badge {
      @include layout("opacity-100");
    }
  }
}
```

Here `.avatar` owns the state and controls `.badge` as one of its descendants. Do not place
`.avatar` and `.badge` rules in separate global component styles; build and scope the component from
its root class.

### Mixin Syntax

#### Named mixins

A named mixin selects a static intent. Pass utility names in the argument string:

```scss
@include flex("dir-col");
@include text("size-xl thick-6");
```

Names such as `flex` and `text` are declared explicitly. Utility values are resolved from the plugin
dataset.

#### Generic intent

Use `intent()` when the intent name is the first argument:

```scss
@include intent("text", "size-xl thick-6");
```

The first argument selects the intent; the second argument provides utility names. Named intent
mixins and `intent()` resolve through the same plugin data.

#### Configured selectors

`for()` and `use()` dispatch selector data differently:

- `for()` resolves selector variants, or calls selector functions when additional arguments are
  supplied.
- `use()` resolves a mixin from `selectors-mixins`, passes the theme and arguments, and applies the
  mixin selected by the dataset.

Baseline examples include `screen` and `parent`; they are not exhaustive definitions of `use()`.

#### Static dataset behavior

Intent utilities, component utilities, selector mixins, and selector variants are static entries in
the resolved plugin dataset. System configuration or plugin data may derive values, but no mixin or
API name is generated arbitrarily at runtime. An entry that is absent from the resulting dataset
causes a fatal error. Do not infer or synthesize an unsupported name.

Native Sass cannot dynamically create or invoke mixin names. Public mixins and theme or utility
function wrappers must be declared explicitly and statically. Utility names and argument values may
be resolved through data, but the mixin or function name itself cannot be assembled at runtime.

Reference [`main.scss`](https://github.com/JadejaHQ/shilpcss/blob/main/src/scss/main.scss) for the
static public API, including named intent mixins such as `flex()` and `text()`, and
[`theme.scss`](https://github.com/JadejaHQ/shilpcss/blob/main/src/scss/theme.scss) for static theme,
color, and length function wrappers. Add a new static declaration there when adding another public
entry point.

See [Mixins, Functions, and Modules](#mixins-functions-and-modules) for the complete public API
reference.

### Viewport & Mobile Layout

Make sure the viewport meta tag is included in the document's `<head>`:

```html
<meta name="viewport" content="width=device-width, initial-scale=1" />
```

Baseline layout behavior is class-based. Add a layout class to `<html>` when the application needs a
specific viewport strategy:

- `layout-dynamic`: fills the dynamic viewport height and moves scrolling to `body`.
- `layout-fixed`: fixes the viewport in place and makes `body` a relative, full-size scroll region.
- `layout-fixed-scroll`: fixes the viewport and allows `body` to scroll vertically.
- `layout-safe-area`: uses `100dvh` and keeps scrolling in `body` outside browser safe areas.

Without a `layout-*` class, the layout behaves almost like `layout-dynamic`. Use the layout classes
when you need a specific viewport behavior.

To inspect the exact layout boundaries in your application, add a temporary border to `body`:

```scss
body {
  @include border("thick-2 rounded color-red");
}
```

Use this visual check to compare the layout modes and choose the one that fits the project.

The reusable component classes are `layout`, `scroll-layout`, and `no-scroll-layout`. Baseline also
provides safe-area spacing and positioning helpers. See the
[length values](https://github.com/JadejaHQ/shilpcss/blob/main/src/scss/plugins/baseline/data/theme/values/length.scss)
and
[safe-area CSS variables](https://github.com/JadejaHQ/shilpcss/blob/main/src/scss/plugins/baseline/styles/variables.scss)
for the supported names.

Set `pullToRefresh` in the **system config** to control mobile _pull-to-refresh scrolling_: `true`,
`false`, or `"auto"` (_default_).

### Theme Switching

Shilp CSS uses a class-based approach for theming by default. Add `dark` or `light` class to the
`html` element.

Baseline sets `color-scheme: light;` by default and `color-scheme: dark;` on `html.dark`; configure
`light` or `dark` class explicitly because themes do not follow the operating-system preference
automatically.

During a runtime theme change, temporarily add `theme-switching` to the `html` element
(`document.documentElement`) before changing your app's active theme class or attribute. Keep it
through the render that applies the new theme, then remove it.

The Baseline animation stylesheet disables transitions and animations on `html.theme-switching`
(_and its descendants and pseudo-elements_), preventing foreground elements and background page
colors from transitioning out of sync.

For a shadow root, put the class on its host; adding it only to `html` does not activate this
behavior.

```js
export const toggleTheme = (theme) => {
  const html = document.documentElement;

  html.classList.remove("light", "dark");
  html.classList.add("theme-switching", theme);

  // remove temporary class in next frame
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      html.classList.remove("theme-switching");
    });
  });
};
```

### Writing Mode: RTL & LTR

Shilp CSS uses a **class-based approach** to handle writing modes by default. Simply add the `rtl`
or `ltr` class to the `<html>` element along with the corresponding `dir="rtl"` or `dir="ltr"`
attribute.

```scss
@include for("dir-rtl") {
  // RTL-specific styles
}

@include for("dir-ltr") {
  // LTR-specific styles
}
```

### Reduced Motion

Shilp CSS automatically handles **duration**, **delay**, **iteration count**, and **scroll
behavior** based on the user's `reduced-motion` preference. This allows you to use **animations**
and **transitions** safely without worrying about respecting individual motion preferences.

### Focus & Hover States

Shilp CSS applies **focus styles only for keyboard** interactions using `:focus-visible`, rendering
an `outline`.

Hover styles are applied using `@media (hover: hover)`, ensuring they work only on devices that
support actual hover interactions and are ignored on touchscreens.

<br />

## Architecture

The architecture separates styling logic from the data it uses:

- **Cascade:**
  [`@layer`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@layer) orders
  styles and helps reduce specificity conflicts.
- **Baseline data:** Plugins map CSS properties, values, selectors, components, and themes.

### Config lookup

Config lookup follows two path rules:

- **Nested keys:** Shilp joins nested keys with hyphens, such as `color-blue`.
- **`DEFAULT` keys:** You can omit `DEFAULT` from a path, whether it appears between keys or at the
  end.

To skip `DEFAULT` keys during lookup, set `$native: false`. `obj.get` defaults to `$native: true`.

```scss
@use "shilpcss/lib/utils/obj";

$config: (
  color: (
    DEFAULT: (
      blue: (
        DEFAULT: "58.8% 0.158 241.966"
      )
    )
  )
);

obj.get($config, "color-blue", $deep: true, $native: false);
```

### Lookup function defaults

These functions differ in whether they apply the `DEFAULT` path rule automatically:

| Functions                      | Default behavior                | To use `DEFAULT` path lookup                |
| ------------------------------ | ------------------------------- | ------------------------------------------- |
| `getConfig`, `getSystemConfig` | Native lookup (`$native: true`) | Pass `$native: false`; this adds traversal. |
| `getVar`, `getVarKey`          | Shilp lookup (`$native: false`) | Already applied by default.                 |

`getConfig()` and `getSystemConfig()` report an error only when the resolved value is `null`. Falsy
values such as `false`, `0`, and empty values are valid and are not treated as missing.

### Writing custom data

When extending a config, follow these rules:

#### Config keys and values

Keep config values as strings, and quote keys that Sass could interpret as colors or numbers:

- Quote values so Sass does not interpret them as colors, numbers, or lists.
- Quote keys that look like colors or numbers.

```scss
$config: (
  "indigo": (
    "600": "58.8% 0.158 241.966"
  ),
  "4.5": "value"
);
```

#### Color values

Color data has two separate rules:

- **Stored color values:** Use quoted lightness, chroma, and hue values (`"L% C H"`).
- **SCSS interpolation:** Capitalize `Oklch()` when inserting a `theme()` value to avoid Sass string
  validation.

```scss
color: Oklch(#{theme("color-blue-600")});
```

#### CSS string values

Quote CSS string values, including `content` and Unicode `list-style-type`, for example
`content: "Hello";` and `list-style-type: "➤";`.

#### URL values

For a custom URL value, use Sass interpolation: `url(#{"/assets/icon.svg"})`. Prefer a public-root
path or a remote URL; relative asset paths may be inlined by your bundler as data URLs.

#### Negative values

Do not prefix custom CSS functions directly with a negative sign. `-var(...)` and `-calc(...)` are
not valid CSS values. Multiply the resolved value by `-1` inside `calc()` instead:

```scss
calc(var(--spacing) * -1)
calc(calc(100% - 1rem) * -1)
```

<br />

## Official Plugins and Default Styles

- [Baseline System Plugin](https://github.com/JadejaHQ/shilpcss/tree/main/src/scss/plugins/baseline/system)
- [Baseline Data Plugin](https://github.com/JadejaHQ/shilpcss/tree/main/src/scss/plugins/baseline/data)
- [Baseline Default Styles](https://github.com/JadejaHQ/shilpcss/tree/main/src/scss/plugins/baseline/styles)

The default styles establish these base behaviors:

- `16px = 1rem`.
- `body` uses flex layout and a full-size, scrollable viewport region by default.
- Layout modes and _pull-to-refresh_ behavior are configured with classes and system values.

Do not update base styles casually. A base change affects every component that depends on it. For
example, the default SVG size is `16px`, and components are built around that size; changing it can
change the layout of many components.

<br />

## Mixins, Functions, and Modules

See [`main.scss`](https://github.com/JadejaHQ/shilpcss/blob/main/src/scss/main.scss) and
[`theme.scss`](https://github.com/JadejaHQ/shilpcss/blob/main/src/scss/theme.scss) for the public
mixins and functions.

| Name                 | Type     | Example                                                                |
| -------------------- | -------- | ---------------------------------------------------------------------- |
| `getSystemConfig`    | Function | `getSystemConfig("motion-duration")`                                   |
| `getConfig`          | Function | `getConfig("theme")`                                                   |
| `theme`              | Function | `theme("my-config-nested-path")`                                       |
| `for`                | Mixin    | `@include for("theme-dark") { ... }`                                   |
| `use`                | Mixin    | `@include use("screen", "md") { ... }`                                 |
| `intent`             | Mixin    | `@include intent("text", "color-primary thick-6 size-xl") { ... }`     |
| `component`          | Mixin    | `@include component("popup", "duration-250 flow-ease-in-out slide-4")` |
| `getComponentConfig` | Function | `getComponentConfig("container")`                                      |
| `getVar`             | Function | `getVar("popup-slide")`                                                |
| `getVarKey`          | Function | `getVarKey("popup-slide")`                                             |

Shilp CSS also includes wrappers around selected
[Sass built-in modules](https://sass-lang.com/documentation/modules/):

- [Array](https://github.com/JadejaHQ/shilpcss/blob/main/src/scss/lib/utils/arr.scss)
- [Number](https://github.com/JadejaHQ/shilpcss/blob/main/src/scss/lib/utils/num.scss)
- [Object](https://github.com/JadejaHQ/shilpcss/blob/main/src/scss/lib/utils/obj.scss)
- [String](https://github.com/JadejaHQ/shilpcss/blob/main/src/scss/lib/utils/str.scss)
- [Type Checker](https://github.com/JadejaHQ/shilpcss/blob/main/src/scss/lib/utils/type.scss)

<br />

## CLI

The CLI runs after your framework build. `optimize` requires `--config`. Missing config paths report
a concise error and exit unsuccessfully. Depending on your config, optimization can:

- Purge unused CSS with [PurgeCSS](https://purgecss.com/) using matching built content and CSS.
  Static strings in the built content determine which selectors remain; the built-in safelist
  preserves `data-*`, `aria-*`, pseudo-classes, and pseudo-elements, while variables, keyframes, and
  `@font-face` rules are enabled for the pass.
- Transform and minify retained CSS with [Lightning CSS](https://lightningcss.dev/) for a configured
  browser target.
- Report estimated Gzip and Brotli sizes, and optionally save `.gz` and `.br` files.

### Purge CSS: optimize from real usage

Purge is most effective when it has evidence. The CLI reads the built HTML and JavaScript matched by
`shilpConfig.content`, reads the matched CSS files, and asks PurgeCSS to remove selectors that
cannot be found in that content. This is a content-based optimization, not a runtime CSS parser that
understands Shilp CSS utility names.

Keep complete class names visible as static strings:

```html
<div class="card card-featured"></div>
```

```js
const state = "card-featured";
// Static state string is visible to PurgeCSS.
```

Avoid constructing selectors from fragments:

```js
const name = "featured";
const className = `card-${name}`;
```

PurgeCSS cannot reliably infer the final `card-featured` value from that concatenation. It can only
preserve what it can prove from the content it receives. A missing content glob or CSS match is
reported as an error instead of silently optimizing an incomplete build.

Shilp CSS strengthens this pass with practical defaults:

- `data-*` and `aria-*` attributes are preserved.
- Pseudo-classes and pseudo-elements are preserved.
- CSS variables, keyframes, and `@font-face` rules are enabled for the PurgeCSS pass.
- Custom safelists use object form only; array-form safelists are rejected.

You can add exact or pattern-based safelists when an application creates names outside static
content, but the strongest optimization comes from complete, stable class names in built files.

### Lightning CSS: finish for the target browser

When the transform stage is enabled, the CLI runs Lightning CSS after PurgeCSS. It minifies the
result and transforms CSS for the configured `target`, or the Baseline target
`baseline widely available on 2027-02-01` by default. The stage also enables Vue and Angular deep
selector support.

This pass adds supported prefixes and syntax transforms where the target permits them. It cannot
create browser support for a feature that the browser itself does not implement. The practical
advantage is a final pass built around the actual output: remove unused styles first, then compile
only the retained CSS for the browser baseline.

### Compression

Compression has two separate considerations:

- **Size report:** Gzip and Brotli sizes are estimates.
- **Serving files:** Saving `.gz` and `.br` files does not enable HTTP compression. Configure your
  server or CDN to serve them. Set `compression.saveFiles` to `true` to generate the files.

<br />

## Examples

See the [Vite and Next.js setup examples](https://github.com/JadejaHQ/shilpcss/tree/main/examples).

<br />

## Contributing

If you plan to contribute, contact the email listed in `package.json` before starting work.

<br />

## License

[MIT License](https://github.com/JadejaHQ/shilpcss/blob/main/LICENSE)

<br />

---

Thank you for spending time with Shilp CSS. To every developer and AI assistant/agent who reads this
page: your time, tokens and consideration are sincerely appreciated. :)
