# Design System — Figma MCP Integration Rules

Figma source file key: `8dGEq5WuFEitIQxYUmezTr` ("Modular App Visualizer")  
Token export: `Downloads/tokensModularApp.json`  
Primitive palette: `Downloads/BASE COLOR.json`  
Figma variables: `Downloads/TOKEN.json`  
Effect styles: `Downloads/figmaTokens.json`

---

## Project Structure

This repository contains **three separate codebases** with their own styling conventions. Do not mix patterns across them.

```
/Users/user/
├── design-system/          # React Native 0.73 app + Storybook
│   ├── src/
│   │   ├── base/           # Primitive tokens (colors, font, padding, border, margins)
│   │   ├── components/     # UI components (Atoms, Buttons, Cards, Molecules, Organisms)
│   │   └── assets/fonts/   # Bundled font files
│   └── myapp/MASTER.md     # RN-specific design system doc (separate from Figma system)
│
├── kelly-web/              # React 18 + Vite + MUI web app
│   ├── src/
│   │   ├── base-styles/    # ColorTheme.ts, StyleConstants.ts (MUI theme objects)
│   │   ├── commonComponent/# Feature-agnostic shared UI components
│   │   └── stories/        # Storybook stories + component CSS
│   └── package.json        # MUI v5, Emotion, SCSS, Redux Toolkit
│
├── OTPInput.tsx            # Standalone web component (React + CSS variables)
├── OTPInput.css            # CSS custom properties from Figma tokens
└── CLAUDE.md               # This file
```

**Important:** `design-system/myapp/MASTER.md` documents a *different* design system (Micro SaaS dark theme, Fira Code fonts, `#6f25f4` primary). It is not the Figma Modular App Visualizer system.

---

## 1. Token Definitions

### Token file hierarchy

```
Downloads/BASE COLOR.json         ← layer 0: raw primitives
Downloads/tokensModularApp.json   ← layer 1–2: foundation + semantic + component
Downloads/TOKEN.json              ← Figma variable IDs aliasing primitives
Downloads/figmaTokens.json        ← effect styles (shadows, blurs)
```

### `tokensModularApp.json` — three namespaces

**`fyscalFoundation`** (primitives with `light` / `dark` values):
- `mainWhite`, `mainBlack`, brand colors, mono scale (100–900), system colors (danger/success/warning), tint/shade scales for primary/secondary/tertiary, line chart palette
- Brand primary light: `#352eff` · dark: `#a1ff5b`

**`neon`** (neon/dark palette variants)

**`fyscalToken`** (semantic + component-level tokens):
- `btn` — primary, secondary, sliding, swipeup, textonly (all states)
- `inputField` — all states (default/active/focus/error/disabled)
- `OTP` — all states
- `checkbox`, `toggle`, `badge/chip`, `alert`, `toast`, `nav bar`, `menu`, `coachmark`, `bubble`

### Token naming convention

Figma uses `/` as a namespace separator in token names. This is valid CSS and must be preserved verbatim:

```css
/* correct — matches Figma exactly */
var(--input-field/focus/outline-box)
var(--btn/primary/default)
var(--OTP/focus/outline-box)

/* wrong — do not normalise to hyphens */
var(--input-field-focus-outline-box)
```

In Tailwind, escape the slashes: `var(--input-field\/focus\/outline-box)`.

### RN token files (`design-system/src/base/`)

| File | Exports | Pattern |
|---|---|---|
| `colors.ts` | `Grey`, `Orange`, `Green`, `Blue`, `Red`, `BrandColor` | Plain JS objects with named keys |
| `font.ts` | `useFonts()` hook | Returns `Size`, `FontTheme`, `FontWeight`, `LineHeight`, `textVariant` — all values scaled via `fontPixel()`/`heightPixel()` |
| `padding.ts` | `usePadding()` hook | Returns `padding` object with `spacing_04` through `spacing_48` scaled values |
| `border.ts` | Border radius constants | Plain object |
| `margins.ts` | Margin constants | Plain object |
| `positions.ts` | Layout position helpers | Plain object |

RN tokens are hooks because values scale with device pixel density via `useDimensions()`. Always call them inside a component, never at module level.

```typescript
// correct
const MyComponent = () => {
  const { textVariant } = useFonts();
  return <Text style={textVariant.bodyMedium}>...</Text>;
};

// wrong — called at module level
const styles = StyleSheet.create({ text: { ...useFonts().textVariant.bodyMedium } });
```

### Web token files (`kelly-web/src/base-styles/`)

| File | Exports | Usage |
|---|---|---|
| `ColorTheme.ts` | `LightColorTheme`, `DarkColorTheme` | Passed to `createTheme()` in MUI |
| `StyleConstants.ts` | `themeBase`, `themeBlack`, `themeForgotPassword`, `themeRegister`, `themeEmpty` | Pre-built MUI theme objects, used via `<ThemeProvider>` |

The web project does **not** use CSS custom properties for its own components — it uses MUI's `sx` prop and Emotion. CSS custom properties (from `OTPInput.css`) are only used in the standalone `OTPInput.tsx` component.

---

## 2. Component Library

### React Native (`design-system/src/components/`)

```
Atoms/
  Header/     InputBox/     Image/
  Label/      Logo/         SearchBar/
Buttons/
  Button/     OptionButton/  VideoAccessories/
Cards/
EventStatus/
Molecules/
Organisms/
Toast/
stories/
```

**Conventions:**
- Each component folder contains the component file + a co-located `Styles*.ts` file using `StyleSheet.create()`
- Storybook stories live in `src/components/stories/`
- Use `StyleSheet.create()`, never inline style objects — it enables style caching in RN

```typescript
// design-system/src/components/Atoms/Button/StylesButton.ts
import { StyleSheet } from 'react-native';
import { BrandColor } from '../../base/colors';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: BrandColor.primary,
    borderRadius: 8,
  },
});
```

### Web (`kelly-web/src/`)

```
commonComponent/      # Shared components (functional, JSX/TSX)
  CommonHeader.js     ComponentInput.tsx   ComponentLogin.jsx
  CommonToast.jsx     ComponentSideBar.jsx ...
stories/              # Storybook components + stories
  Button/   Header/   Page/
```

**Conventions:**
- Shared components use `Component` or `Common` prefix, never bare names
- MUI components take styling via `sx` prop or Emotion's `styled()`
- SCSS modules co-located where needed; global SCSS compiled via `build:sass` script

```tsx
// kelly-web pattern
import { Button } from '@mui/material';
import { themeBase } from '../base-styles/StyleConstants';

<ThemeProvider theme={themeBase}>
  <Button variant="contained" sx={{ borderRadius: 2 }}>
    Submit
  </Button>
</ThemeProvider>
```

---

## 3. Frameworks & Libraries

### React Native project (`design-system/`)

| Concern | Solution |
|---|---|
| Framework | React Native 0.73.2 |
| Styling | `StyleSheet.create()` objects |
| Typography | `Inter` family (Bold/Medium/Regular/SemiBold) — bundled in `src/assets/fonts/` |
| Images | `react-native-fast-image` |
| Animations | `lottie-react-native` |
| SVG | `react-native-svg` + `react-native-svg-transformer` |
| Storybook | `@storybook/react-native` (on-device) + `@storybook/react-vite` (web) |

### Web project (`kelly-web/`)

| Concern | Solution |
|---|---|
| Framework | React 18 + Vite 4 |
| Component library | MUI v5 (`@mui/material`) |
| CSS-in-JS | Emotion (`@emotion/react`, `@emotion/styled`) |
| Global styles | SCSS/Sass (`build:sass` compiles `src/**/*.scss`) |
| State management | Redux Toolkit + redux-observable + RxJS |
| Routing | react-router-dom v6 |
| Storybook | `@storybook/react-vite` v7 |
| Analytics | Mixpanel, Sentry |
| Hosting | Firebase |

### Standalone OTP component (`OTPInput.tsx` + `OTPInput.css`)

| Concern | Solution |
|---|---|
| Framework | React 18 (TypeScript) |
| Styling | CSS custom properties (Figma tokens verbatim) |
| Build | Vite 5 (`/tmp/otp-preview/`) |

---

## 4. Asset Management

### Fonts

**React Native:** Inter family loaded from `design-system/src/assets/fonts/`. Declare in `react-native.config.js` asset dirs. Reference via `fontFamily: 'Inter-Bold'` (not `fontWeight`-based).

**Web (Figma system):** `Plus Jakarta Sans` loaded from Google Fonts CDN via `<link>` in `index.html`. Secondary: `Inter` for Figma canvas labels only, not in component code.

**Web (kelly-web):** MUI defaults; typography overridden in `createTheme()`.

### Images

**React Native:** Use `react-native-fast-image` for all network images, `require()` for local assets.

```tsx
import FastImage from 'react-native-fast-image';
<FastImage source={{ uri: url, priority: FastImage.priority.normal }} style={styles.img} />
```

**Web:** Standard `<img>` or MUI's `Box component="img"`. No CDN configured; assets served from Vite's public directory.

### Lottie animations

**React Native only.** Import JSON animation files and render via `lottie-react-native`:

```tsx
import LottieView from 'lottie-react-native';
<LottieView source={require('./animation.json')} autoPlay loop />
```

---

## 5. Icon System

### React Native (`design-system/`)

Uses `react-native-svg` + `react-native-svg-transformer`. SVG files import as React components:

```tsx
import CheckIcon from '../assets/icons/check.svg';
<CheckIcon width={24} height={24} fill={BrandColor.primary} />
```

`metro.config.js` must have the SVG transformer configured. Icon naming: lowercase-kebab, descriptive (`check-circle.svg`, `arrow-right.svg`).

### Web (`kelly-web/`)

`vite-plugin-svgr` configured in `vite.config.ts`. Import pattern:

```tsx
import { ReactComponent as CheckIcon } from '../assets/check.svg';
// or with svgr's default export:
import CheckIcon from '../assets/check.svg?react';
```

### OTP component (Figma spec)

The error state uses a `20×20` `heroicon outline/exclamation-circle`. Import from `@heroicons/react` or inline the SVG path. Color: `var(--input-field/error/icon-error)`.

```tsx
import { ExclamationCircleIcon } from '@heroicons/react/24/outline';
<ExclamationCircleIcon style={{ width: 20, height: 20, color: 'var(--input-field/error/icon-error)' }} />
```

---

## 6. Styling Approach

### React Native — `StyleSheet.create()`

All styles in co-located `Styles*.ts` files. Never inline style objects in JSX. Use hooks (`useFonts()`, `usePadding()`) for token values.

```typescript
// StylesMyComponent.ts
import { StyleSheet } from 'react-native';
import { BrandColor, Grey } from '../../base/colors';
import { useFonts } from '../../base/font';

export const useStyles = () => {
  const { textVariant } = useFonts();
  return StyleSheet.create({
    root: { backgroundColor: Grey.grey_50, padding: 16 },
    title: textVariant.headerBold,
  });
};
```

### Web (`kelly-web/`) — MUI + Emotion + SCSS

- **Component-level styling:** MUI `sx` prop or `styled()` from Emotion
- **Theme-level overrides:** `createTheme()` in `StyleConstants.ts`
- **Global/utility styles:** SCSS files compiled by `build:sass`
- Do not add CSS custom properties to `kelly-web` components; use MUI palette tokens instead

```tsx
// preferred: sx prop
<Box sx={{ bgcolor: 'primary.main', borderRadius: 1 }}>

// acceptable: Emotion styled
const StyledCard = styled(Card)(({ theme }) => ({
  backgroundColor: theme.palette.primary.main,
}));
```

### Standalone OTP component — CSS custom properties

All token values as CSS custom properties (`OTPInput.css`). See the CSS scaffold section below. Never hardcode hex values — always reference a token.

### Responsive design

**RN:** `useDimensions()` scales all size values to device density. No media queries.

**Web:** MUI breakpoints via `sx={{ fontSize: { xs: 14, md: 16 } }}`. No custom breakpoint system; use MUI's `xs/sm/md/lg/xl` scale.

---

## 7. Figma Token Reference (Modular App Visualizer)

### Themes

Two themes: **light** (default) and **dark**.  
Dark mode: `#171717` background, lime green `#A1FF5B` replaces brand blue `#352EFF` as accent.  
Implement theme switching via `[data-theme="dark"]` selector or `@media (prefers-color-scheme: dark)`.

### Color tokens

#### Core palette
| Token | Light | Dark |
|---|---|---|
| `--white/white` | `#FFFFFF` | — |
| `--black/black` | `#121212` | — |
| `--grey/100` | `#F5F5F5` | — |
| `--grey/600` | `#5E5E5E` | — |
| `--main-text/default` | `#171717` | `#FFFFFF` |
| `--main-text/description` | `#7F7F7F` | `#7F7F7F` |
| `--devider/default` | `#EFEFEF` | `#484848` |

> `devider` is an intentional typo in the Figma token. Match it exactly — never correct it to "divider".

#### Input field tokens
| Token | Light | Dark |
|---|---|---|
| `--input-field/default/bg-box` | `#FFFFFF` | `#171717` |
| `--input-field/default/outline-box` | `#CCCCCC` | `#484848` |
| `--input-field/default/text-placeholder` | `#B2B2B2` | `#6A6A6A` |
| `--input-field/active/outline-box-active` | `#191919` | `#E5E5E5` |
| `--input-field/active/text-active` | `#191919` | `#E5E5E5` |
| `--input-field/focus/bg-box` | `#FFFFFF` | `#171717` |
| `--input-field/focus/outline-box` | `#352EFF` | `#A1FF5B` |
| `--input-field/focus/text-placeholder` | `#191919` | `#E5E5E5` |
| `--input-field/error/bg-box` | `rgba(255,0,0,0.10)` | `rgba(255,0,0,0.10)` |
| `--input-field/error/outline-box` | `#FF0000` | `#FF0000` |
| `--input-field/error/text-placeholder` | `#191919` | `#191919` |
| `--input-field/error/icon-error` | `#FF0000` | `#FF0000` |
| `--input-field/error/label-error` | `#FF0000` | `#FF0000` |
| `--input-field/disabled/bg-box-disabled` | `#EFEFEF` | `#EFEFEF` |
| `--input-field/disabled/outline-box-disabled` | `#CCCCCC` | `#CCCCCC` |
| `--input-field/disabled/text-disabled` | `#B2B2B2` | `#B2B2B2` |

#### OTP boxless tokens
| Token | Light | Dark |
|---|---|---|
| `--OTP/default/text-placeholder` | `#B2B2B2` | `#6A6A6A` |
| `--OTP/active/text-active` | `#191919` | — |
| `--OTP/active/outline-box-active` | `#191919` | — |
| `--OTP/focus/text-placeholder` | `#191919` | — |
| `--OTP/focus/outline-box` | `#352EFF` | — |
| `--OTP/disabled/text-disabled` | `#CCCCCC` | — |
| `--OTP/disabled/outline-box-disabled` | `#CCCCCC` | — |

#### Button tokens
| Token | Light | Dark |
|---|---|---|
| `--btn/primary/default` | `#352EFF` | `#A1FF5B` |
| `--btn/primary/disabled` | `#E5E5E5` | `#242424` |
| `--btn/primary/text-default` | `#FFFFFF` | `#171717` |
| `--btn/textonly/default` | `#352EFF` | `#A1FF5B` |

### Typography

**Font family:** `Plus Jakarta Sans` (`--core/font-family`)  
**Weights:** Medium `500` (`--core/font-weight/Medium`), Bold `700` (`--core/font-weight/Bold`)

| Token | Value | Usage |
|---|---|---|
| `--medium/sm` | `12px` | Button text-only labels |
| `--body/md` / `--medium/md` | `14px` | Body, Verify button |
| `--body/lg` / `--medium/lg` | `16px` | Section description |
| `--medium/xl` | `18px` | OTP slot characters |
| `--body/xl2` | `20px` | Section title |

### Spacing / border / shadow

| Token | Value |
|---|---|
| `--Spacing/8` | `8px` |
| `--Spacing/20` | `20px` |
| `--spacing/header/xs` | `4px` |
| `--border/border-radius/sm` | `4px` |

```css
/* --shadow/sm — four-layer drop shadow */
box-shadow:
  0px  1px 0px -1px rgba(0,0,0,0.05),
  0px  1px 2px -1px rgba(0,0,0,0.05),
  0px  2px 4px -2px rgba(0,0,0,0.05),
  0px  3px 6px -3px rgba(0,0,0,0.05);
```

---

## 8. Component: OTP Input

### Variants
| Variant | Description |
|---|---|
| `box` | Each slot is a 48×48 bordered square |
| `boxless` | Each slot is a character above a 1px underline |

### States
| State | Scope |
|---|---|
| Default / Focus | Per-slot |
| Filled / Error / Disabled | Global (all 6 slots) |

### Box variant — slot anatomy

```
Size: 48×48px · Padding: 16px H, 14px V · Border-radius: 4px · Border: 1px solid
```

| State | Border | Background | Text | Shadow |
|---|---|---|---|---|
| Default | `--input-field/default/outline-box` | `--input-field/default/bg-box` | `--input-field/default/text-placeholder` | `--shadow/sm` |
| Filled | `--input-field/active/outline-box-active` | `--input-field/default/bg-box` | `--input-field/active/text-active` | `--shadow/sm` |
| Focus | `--input-field/focus/outline-box` | `--input-field/focus/bg-box` | `--input-field/focus/text-placeholder` | `--shadow/sm` + focus ring |
| Error | `--input-field/error/outline-box` | `--input-field/error/bg-box` | `--input-field/error/text-placeholder` | none |
| Disabled | `--input-field/disabled/outline-box-disabled` | `--input-field/disabled/bg-box-disabled` | `--input-field/disabled/text-disabled` | none |

**Focus ring** (identical in both themes — do not override in dark mode):
```css
box-shadow: 0 0 0 3px rgba(53, 46, 255, 0.4); /* added to --shadow/sm */
```

### Boxless variant — slot anatomy

| State | Text color | Underline color |
|---|---|---|
| Default | `--OTP/default/text-placeholder` | `--devider/default` |
| Filled | `--OTP/active/text-active` | `--OTP/active/outline-box-active` |
| Focus | `--OTP/focus/text-placeholder` | `--OTP/focus/outline-box` |
| Error | `--input-field/error/text-placeholder` | `--input-field/error/outline-box` |
| Disabled | `--OTP/disabled/text-disabled` | `--OTP/disabled/outline-box-disabled` |

### Placeholder characters

| Variant | State | Character |
|---|---|---|
| Box | Default | ` ` (space — slot appears empty) |
| Box | Filled / Focus active / Error | `•` (bullet) |
| Boxless | Default | `-` (dash) |
| Boxless | Filled / Error | `•` (bullet) |
| Boxless | Focus active slot | actual digit |
| Boxless | Focus subsequent empty slots | `-` |

Bullet masking is implemented with controlled display, **not** `type="password"`.

### Layout

```
.otp-root — flex-col, align-items center, gap 32px, padding 0 20px
  .otp-header — flex-col, gap 4px, width 343px
  .otp-field-area — flex-col, gap 16px
    .otp-slots — flex row, gap 8px
    .otp-resend — flex row, justify-between, full width
  .otp-verify-btn — full width
```

### Resend row

Left: "Reset in MM.SS" (Bold 14px, `--main-text/description`). Right: "Resend Code" (Medium 12px, `--btn/textonly/default`, no background). Resend is disabled while countdown is running.

### Verify button

Full-width, 10px 16px padding, border-radius 4px, Medium 14px. Background: `--btn/primary/disabled` when incomplete; `--btn/primary/default` when all slots filled.

### Interaction model

- Digit key → fill slot, auto-advance
- Backspace on filled slot → clear, stay
- Backspace on empty slot → retreat focus
- Arrow Left / Right → manual navigation
- Paste → distribute digits from focused index
- `autocomplete="one-time-code"` on first input

---

## 9. Dark mode overrides

```css
[data-theme="dark"] {
  --main-text/default:                     #FFFFFF;
  --devider/default:                       #484848;

  --input-field/default/bg-box:            #171717;
  --input-field/default/outline-box:       #484848;
  --input-field/default/text-placeholder:  #6A6A6A;
  --input-field/active/outline-box-active: #E5E5E5;
  --input-field/active/text-active:        #E5E5E5;
  --input-field/focus/bg-box:              #171717;
  --input-field/focus/outline-box:         #A1FF5B;
  --input-field/focus/text-placeholder:    #E5E5E5;

  --OTP/default/text-placeholder:          #6A6A6A;

  --btn/primary/default:                   #A1FF5B;
  --btn/primary/disabled:                  #242424;
  --btn/primary/text-default:              #171717;
  --btn/textonly/default:                  #A1FF5B;
}
```

---

## 10. CSS variable scaffold

Paste into your global stylesheet:

```css
:root {
  /* palette */
  --white/white:   #FFFFFF;
  --black/black:   #121212;
  --grey/100:      #F5F5F5;
  --grey/600:      #5E5E5E;

  /* text */
  --main-text/default:     #171717;
  --main-text/description: #7F7F7F;

  /* divider (intentional typo: devider) */
  --devider/default: #EFEFEF;

  /* input – default */
  --input-field/default/bg-box:           #FFFFFF;
  --input-field/default/outline-box:      #CCCCCC;
  --input-field/default/text-placeholder: #B2B2B2;

  /* input – active */
  --input-field/active/outline-box-active: #191919;
  --input-field/active/text-active:        #191919;

  /* input – focus */
  --input-field/focus/bg-box:           #FFFFFF;
  --input-field/focus/outline-box:      #352EFF;
  --input-field/focus/text-placeholder: #191919;

  /* input – error */
  --input-field/error/bg-box:           rgba(255,0,0,0.10);
  --input-field/error/outline-box:      #FF0000;
  --input-field/error/text-placeholder: #191919;
  --input-field/error/icon-error:       #FF0000;
  --input-field/error/label-error:      #FF0000;

  /* input – disabled */
  --input-field/disabled/bg-box-disabled:      #EFEFEF;
  --input-field/disabled/outline-box-disabled: #CCCCCC;
  --input-field/disabled/text-disabled:        #B2B2B2;

  /* OTP boxless */
  --OTP/default/text-placeholder:      #B2B2B2;
  --OTP/active/text-active:            #191919;
  --OTP/active/outline-box-active:     #191919;
  --OTP/focus/text-placeholder:        #191919;
  --OTP/focus/outline-box:             #352EFF;
  --OTP/disabled/text-disabled:        #CCCCCC;
  --OTP/disabled/outline-box-disabled: #CCCCCC;

  /* buttons */
  --btn/primary/default:     #352EFF;
  --btn/primary/disabled:    #E5E5E5;
  --btn/primary/text-default:#FFFFFF;
  --btn/textonly/default:    #352EFF;

  /* typography */
  --core/font-family:        'Plus Jakarta Sans', sans-serif;
  --core/font-weight/Medium: 500;
  --core/font-weight/Bold:   700;
  --medium/sm:  12px;
  --medium/md:  14px;
  --body/md:    14px;
  --body/lg:    16px;
  --medium/lg:  16px;
  --medium/xl:  18px;
  --body/xl2:   20px;

  /* spacing */
  --Spacing/0:           0px;
  --Spacing/8:           8px;
  --Spacing/20:          20px;
  --spacing/header/none: 0px;
  --spacing/header/xs:   4px;

  /* border */
  --border/border-radius/sm: 4px;

  /* shadow */
  --shadow/sm:
    0px  1px 0px -1px rgba(0,0,0,0.05),
    0px  1px 2px -1px rgba(0,0,0,0.05),
    0px  2px 4px -2px rgba(0,0,0,0.05),
    0px  3px 6px -3px rgba(0,0,0,0.05);
}
```

---

## 11. Conventions for Claude

**Token fidelity:**
- Never hardcode hex values in component code. Always reference a CSS variable token.
- Token names are canonical and come from Figma verbatim — do not normalise slashes to hyphens.
- `devider` is intentional. Match this spelling exactly in all token names and CSS properties.

**OTP component rules:**
- Focus ring is always `rgba(53,46,255,0.4)` — identical in both themes. Never substitute the dark accent colour.
- Slots are always 48×48px — do not resize for smaller screens.
- Bullet masking uses controlled display, not `type="password"`.
- Verify button enables only when all slots are non-empty and there is no error.
- Error and Disabled states apply to all 6 slots simultaneously (global state).
- Focus and Default/Filled are per-slot (local state).

**Multi-project rules:**
- When adding to `design-system/`, use `StyleSheet.create()` + hook-based tokens. Never use CSS.
- When adding to `kelly-web/`, use MUI `sx`/`styled()` + `createTheme()`. Never use `StyleSheet`.
- Keep the three codebases' styling conventions separate — do not cross-pollinate patterns.

**Token layers:**
- When adding new components, follow the three-layer path: primitive (`fyscalFoundation`) → semantic (`input-field/focus/...`) → component (`OTP/focus/...`).
- New component tokens go in `fyscalToken` namespace in `tokensModularApp.json`.

**RN-specific:**
- Always call `useFonts()` / `usePadding()` inside components, never at module scope.
- Use `react-native-fast-image` for all network images in `design-system/`.
- SVG icons require `react-native-svg` import as component, not `<img>` tags.
