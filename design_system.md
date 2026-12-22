---
name: "نادي شباب المحبة — Warm Hearth Design System"
description: "An Arabic RTL design system for a youth-led charitable platform, built around warm terracotta and amber tones, structured Kufi headlines, and soft organic tonal surfaces."
---

## Overview

**نادي شباب المحبة** (Shabab Al-Mahabba Club) is a community-driven charitable platform and supervisor management suite designed in Arabic (`dir="rtl"`). The interface evokes warmth, sincerity, and transparency—encouraging generosity without feeling clinical or overly corporate.

The visual language blends **Soft Organic Tonal** layering with **Editorial Warmth**: warm cream-tinted surfaces (`#FFF8F5`, `#FCF2EB`) replace stark white, deep terracotta (`#9B2F00` / `#C2410C`) anchors primary actions, and warm amber (`#904D00` / `#D97707`) highlights progress and community milestones.

## Colors

The palette derives from a deep terracotta primary (`#C2410C`) and warm amber secondary (`#D97707`) paired with warm stone neutrals. Light mode is the primary experience, with full dark-mode tokens defined for completeness.

- **Primary (`primary`, `primary-container`):** Terracotta tones representing warmth, urgency, and human connection. Used for primary CTAs ("أرغب بالمساهمة"), active navigation states, and key progress indicators.
- **Secondary (`secondary`, `secondary-container`):** Warm amber and saffron tones representing hope and generosity. Used for impact highlights, progress accents, and campaign badges.
- **Surfaces (`surface`, `surface-container-*`):** Warm parchment and sand-tinted neutrals that step outward to create hierarchy without heavy borders.
- **Semantic Status (`success`, `warning`, `error`):** Reserved strictly for initiative completion states, funding thresholds, and form validation.

```yaml
colors:
  accent: "#D97707"
  success: "#15803D"
  on-success: "#FFFFFF"
  success-container: "#DCFCE7"
  on-success-container: "#14532D"
  warning: "#B45309"
  on-warning: "#FFFFFF"
  warning-container: "#FEF3C7"
  on-warning-container: "#78350F"
  light:
    primary: "#9B2F00"
    on-primary: "#FFFFFF"
    primary-container: "#C2410C"
    on-primary-container: "#FFECE7"
    secondary: "#904D00"
    on-secondary: "#FFFFFF"
    secondary-container: "#FE932C"
    on-secondary-container: "#663500"
    tertiary: "#0051AF"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#0069DE"
    on-tertiary-container: "#ECF0FF"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FFF8F5"
    on-background: "#1F1B17"
    surface: "#FFF8F5"
    surface-dim: "#E2D8D2"
    surface-bright: "#FFF8F5"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#FCF2EB"
    surface-container: "#F6ECE6"
    surface-container-high: "#F0E6E0"
    surface-container-highest: "#EAE1DA"
    on-surface: "#1F1B17"
    surface-variant: "#FFDBD0"
    on-surface-variant: "#59413A"
    outline: "#8D7168"
    outline-variant: "#E1BFB5"
    inverse-surface: "#342F2B"
    inverse-on-surface: "#F9EFE8"
    inverse-primary: "#FFB59D"
  dark:
    primary: "#FFB59D"
    on-primary: "#5D1800"
    primary-container: "#C2410C"
    on-primary-container: "#FFECE7"
    secondary: "#FFB77D"
    on-secondary: "#4D2600"
    secondary-container: "#D97707"
    on-secondary-container: "#3C1C00"
    tertiary: "#ADC6FF"
    on-tertiary: "#002E69"
    tertiary-container: "#0069DE"
    on-tertiary-container: "#ECF0FF"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#17130F"
    on-background: "#EAE1DA"
    surface: "#17130F"
    surface-dim: "#17130F"
    surface-bright: "#3E3834"
    surface-container-lowest: "#110D0A"
    surface-container-low: "#1F1B17"
    surface-container: "#231F1B"
    surface-container-high: "#2E2925"
    surface-container-highest: "#393430"
    on-surface: "#EAE1DA"
    surface-variant: "#59413A"
    on-surface-variant: "#E1BFB5"
    outline: "#A88A81"
    outline-variant: "#59413A"
    inverse-surface: "#EAE1DA"
    inverse-on-surface: "#342F2B"
    inverse-primary: "#AC3400"
```

## Typography

Arabic typography requires generous line heights to accommodate diacritics, ascenders, and descenders cleanly. **Noto Kufi Arabic** brings geometric clarity and dignity to headings and impact numbers, while **Noto Sans Arabic** ensures effortless legibility across campaign stories, form labels, and data tables. **IBM Plex Mono** is available for structured identifiers or numeric alignment where needed.

All numeric metrics, currency figures (ر.س), and progress percentages use `tabular-nums`.

```yaml
typography:
  display-lg:
    fontFamily: "Noto Kufi Arabic"
    fontSize: 44px
    fontWeight: 700
    lineHeight: 58px
    letterSpacing: 0px
  display-lg-mobile:
    fontFamily: "Noto Kufi Arabic"
    fontSize: 30px
    fontWeight: 700
    lineHeight: 42px
    letterSpacing: 0px
  headline-lg:
    fontFamily: "Noto Kufi Arabic"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: 0px
  headline-md:
    fontFamily: "Noto Kufi Arabic"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: 0px
  headline-sm:
    fontFamily: "Noto Kufi Arabic"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Noto Kufi Arabic"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Noto Sans Arabic"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Noto Sans Arabic"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Noto Sans Arabic"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Noto Sans Arabic"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Noto Sans Arabic"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0px
  label-sm:
    fontFamily: "Noto Sans Arabic"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

The entire platform operates in right-to-left (`dir="rtl"`) on `<html>`. Desktop layouts use a centered max-width container (`1200px` / `max-w-7xl`) with a 12-column CSS Grid, `24px` gutters, and generous vertical section rhythm (`48px`–`64px`). On mobile viewports, multi-column grids collapse cleanly to single-column stacks with `16px` page margins.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy relies on **Tonal Layers** rather than heavy drop shadows:
- Page canvas rests on `surface` (`#FFF8F5`).
- Primary content cards and dashboard panels rest on `surface-container-lowest` (`#FFFFFF`) or `surface-container-low` (`#FCF2EB`) with subtle `outline-variant` (`#E1BFB5`) hairline borders (`1px`).
- Interactive hover states and highlighted banners use `surface-container` (`#F6ECE6`) or warm `primary-container` (`#C2410C`).
- Ambient shadows are used sparingly on floating modals or primary CTAs, tinted softly rather than harsh black.

## Shapes

Soft, approachable geometry reinforces the human warmth of charitable giving:
- **Primary & Secondary Buttons:** Full pill (`rounded-full`, `9999px`) for inviting, tactile calls to action.
- **Cards & Containers:** Soft organic corners (`rounded-lg`, `16px`) for campaign cards, stat blocks, and archive photos; `rounded-xl` (`24px`) for hero banners.
- **Inputs & Badges:** `rounded-md` (`12px`) for form inputs in the supervisor dashboard; `rounded-full` for status pills and progress bars.

```yaml
rounded:
  sm: 6px
  DEFAULT: 12px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is gentle, grounded, and purposeful—never flashy. Interactive buttons and cards respond within `150ms` using `ease-out`, while progress bars and modal sheets glide smoothly over `250ms`–`350ms`. All animations respect `prefers-reduced-motion` and animate only `transform`, `opacity`, and color.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  progress-fill:
    duration: 350ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Warm, transparent, and encouraging. Speaks directly to the community ("معاً نصنع الفرق", "مساهمتك تصل لمستحقيها") without exaggerated hype or bureaucratic stiffness.
- **Terminology:** Use consistent Arabic terms: **المبادرة / الحملة** (Initiative/Campaign), **المستهدف** (Target), **المبلغ المجموع** (Collected Amount), **نسبة الإنجاز** (Progress Percentage), **سجل الشفافية / الأرشيف** (Transparency Archive).
- **Action Labels:** Clear, action-oriented Arabic verbs and phrases: "أرغب بالمساهمة", "إضافة مبادرة جديدة", "حفظ المبادرة".
- **Numbers & Currency:** Use standard Western Arabic numerals (`125,400`) with `tabular-nums` for crisp alignment in statistics and tables, paired with `ر.س` (or generic currency unit) and `%` for percentages.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Table** → `@components/table.html` — `table-standard`, `table-interactive`, `table-selectable`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
