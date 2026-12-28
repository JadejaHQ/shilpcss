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
[Shilp CSS Baseline skill](https://github.com/JadejaHQ/shilpcss/blob/main/src/cli/skills/shilpcss-baseline/SKILL.md)
helps coding agents use Shilp CSS in applications. Set `shilpConfig.skills.destination` and
`shilpConfig.skills.pick` in your config, then use:

```sh
# list available skills and latest version
shilpcss skills list

# install selected skills from the config file
shilpcss skills install --config <path>
```

If `shilpConfig.skills` is omitted, no skills are installed. Neither command optimizes CSS.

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
pnpm add -D "github:JadejaHQ/shilpcss#v1.0.0-beta.7" sass-embedded
```

Shilp CSS is currently installed from the GitHub `beta` branch, not the npm registry. The branch
contains the built `dist` package. The package manager lockfile pins the resolved commit; update the
Git dependency to move to a newer beta build. Shilp CSS installs the optimizer's runtime
dependencies automatically. The Vite example also installs `lightningcss` directly because its Vite
config selects Lightning CSS as the CSS transformer; see
[`examples/vite/package.json`](https://github.com/JadejaHQ/shilpcss/blob/main/examples/vite/package.json).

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
- Pass the config path to the CLI in your build script. `--config` is required for `optimize` and
  `skills install`.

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

  // Optional. Used only by `shilpcss skills install`.
  // Make sure `skills` folder exists.
  skills: {
    destination: join(import.meta.dirname, "./skills"),
    pick: ["shilpcss-baseline"]
  },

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
- If `shilpConfig.skills` is omitted, the skills command does nothing.
- `shilpConfig.skills.destination` must be an absolute path. Make sure the destination folder
  exists.
- `shilpConfig.skills.pick` selects packaged skill folders. Only `skills install` reads this option.
- Selected folders are copied into the destination and replace matching files. Unselected folders
  are left untouched. Missing or empty selections do nothing.

These globs match the Vite example. Next.js uses different build paths; see its
[optimizer config](https://github.com/JadejaHQ/shilpcss/blob/main/examples/next/shilp.config.js).

### 5. Run optimization after the build

Add the optimizer after your framework's build command:

```json
{
  "type": "module",
  "scripts": {
    "css:skills:list": "shilpcss skills list",
    "css:skills:install": "shilpcss skills install --config ./shilp.config.js",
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

The framework must compile SCSS with `sass-embedded`.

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
      // Uses sass-embedded when installed.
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

### Mixin Syntax

The mixin syntax has a few separate parts:

- **Named mixins:** The mixin name selects the intent (`flex`, `text`). Pass utility values in its
  argument string.
- **Generic `intent()` mixin:** Its first argument selects the intent; the next argument provides
  utility values.
- **Configured selectors:** `for()` and `use()` are both mixins, but they resolve different data.
  `for()` uses selector variants or, when arguments are supplied, selector functions. `use()`
  applies a mixin from `selectors-mixins`; that mixin defines the output. Baseline examples include
  `screen` and `parent`, not an exhaustive list of `use()` behavior.
- **More APIs:** See [Mixins, Functions, and Modules](#mixins-functions-and-modules).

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

### Purge CSS

Include your built HTML and JavaScript in `shilpConfig.content`.

🚨 Avoid dynamic class name concatenation. PurgeCSS can retain complete, static class names, but
cannot reliably infer names assembled at runtime.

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

<br />

## Official Plugins and Default Styles

- [Baseline System Plugin](https://github.com/JadejaHQ/shilpcss/tree/main/src/scss/plugins/baseline/system)
- [Baseline Data Plugin](https://github.com/JadejaHQ/shilpcss/tree/main/src/scss/plugins/baseline/data)
- [Baseline Default Styles](https://github.com/JadejaHQ/shilpcss/tree/main/src/scss/plugins/baseline/styles)

The default styles establish these base behaviors:

- `16px = 1rem`.
- `body` uses flex layout and a full-size, scrollable viewport region by default.
- Layout modes and _pull-to-refresh_ behavior are configured with classes and system values.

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

The CLI runs after your framework build. Both `optimize` and `skills install` require `--config`.
Missing config paths, unknown skill actions, and missing matched files report a concise error and
exit unsuccessfully. Depending on your config, optimization can:

- Remove unused CSS with [PurgeCSS](https://purgecss.com/).
- Transform and minify CSS with [Lightning CSS](https://lightningcss.dev/).
- Report estimated Gzip and Brotli sizes, and optionally save `.gz` and `.br` files.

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
