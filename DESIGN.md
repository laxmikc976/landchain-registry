# Design Brief

## Purpose & Tone
Blockchain-based Land Record Management System. Professional government registry aesthetic with modern SaaS accessibility. Conveys trust, immutability, and institutional authority without rigidity. Card-based dashboard reduces cognitive load; mobile-first ensures accessibility across all devices.

## Differentiation
**Block-as-Card visual structure** — land records rendered as "blocks" in UI echoing blockchain terminology. Cards feature subtle left-border accent (indigo) suggesting block chain links. Transaction cards show flow direction subtly. Block viewer table displays chain structure transparently, no hidden complexity.

## Palette

| Token | Light | Dark | Purpose |
|-------|-------|------|---------|
| primary | `0.45 0.25 265` (deep indigo) | `0.72 0.22 265` | Authority, blockchain primary |
| secondary | `0.7 0.18 200` (cyan) | `0.65 0.16 200` | Institutional trust, secondary actions |
| accent | `0.68 0.19 192` (bright cyan) | `0.75 0.17 192` | Interactive highlights, CTAs |
| success | `#10B981` (emerald) | `#10B981` | Land ownership, validation |
| destructive | `0.55 0.22 25` | `0.65 0.19 22` | Warnings, revoke actions |
| background | `0.98 0` (near white) | `0.12 0` (near black) | Content surface |
| muted | `0.94 0.02 0` | `0.22 0.01 0` | Disabled, secondary text |

## Typography
Display: **General Sans** (geometric precision, modern government). Body: **Inter** (clean legibility, legal docs). Mono: **JetBrains Mono** (blockchain hashes, transaction IDs).

## Shape Language
Radius: **8px** (deliberate, structured document feel, not overly rounded). Shadows: **subtle elevation only** (shadow-sm on cards, no glow/neon). Borders: **1px solid** on cards and inputs.

## Structural Zones

| Zone | Treatment | Purpose |
|------|-----------|---------|
| Header/Nav | `bg-card border-b` with subtle shadow | Fixed navigation, logo placement |
| Main Content | `bg-background` with `md:p-6 sm:p-4` | Content canvas |
| Cards | `bg-card rounded-lg border border-l-4 border-l-primary` | Data containers with chain link visual |
| Sidebar | `bg-sidebar border-r` if present | Secondary navigation, permissions |
| Footer | `bg-muted/20 border-t` | Metadata, blockchain status |

## Spacing & Rhythm
**Tight density** (productivity/CRUD app): `gap-4` between cards, `p-4` inside cards. Mobile: single column. Tablet: 2-col grid. Desktop: 3–4 col grid per section. **Vertical rhythm**: 1.5 line-height for body, 1.2 for headers.

## Component Patterns
Cards: `.card-block` utility with left-border accent. Badges: `.badge-success` / `.badge-pending` for ownership/transaction states. Buttons: primary (indigo bg, white text), secondary (border, indigo text), destructive (red bg). Inputs: `.input-ring` with focus ring matching primary.

## Motion
Default transition: **0.3s cubic-bezier(0.4, 0, 0.2, 1)** on interactive elements. Accordion open/close: **0.2s ease-out**. No bouncy or delayed animations — responsive, predictable.

## Constraints
**No bootstrap defaults.** No generic blue CTAs. All colors use OKLCH tokens. No arbitrary Tailwind classes or inline styles. All interactive states (hover, focus, active) use semantic tokens. Mobile-first breakpoints only (`sm`, `md`, `lg`). Dark mode supported, follows same token structure.

## Signature Detail
**Left-border accent on cards** (`border-l-4 border-l-primary`) creates visual metaphor of blockchain links connecting records. Mono font on transaction IDs and block hashes reinforces cryptographic authenticity. Subtle shadows on cards (not flat, not intense) suggest institutional weight.
