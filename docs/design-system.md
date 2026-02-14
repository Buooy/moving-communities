# Moving Communities - Design System

## Brand Identity

Moving Communities is a community transport app for Marine Parade, connecting family members of mobility-impaired residents with volunteer drivers. The brand is:

- **Community-focused**: Warm, approachable, neighborly
- **Trustworthy**: Reliable, professional, consistent
- **Accessible**: Inclusive by design, barrier-free interaction
- **Functional**: Clean, modern, purpose-driven (PoC -- functional over flashy)

---

## Color Palette

### Primary

| Token | Hex | Usage |
|-------|-----|-------|
| `--color-primary` | `#2563eb` | Primary actions, links, active states |
| `--color-primary-dark` | `#1d4ed8` | Hover/pressed states |
| `--color-primary-light` | `#dbeafe` | Backgrounds, subtle highlights |

### Secondary (Warm)

| Token | Hex | Usage |
|-------|-----|-------|
| `--color-secondary` | `#f59e0b` | Warm accents, attention elements |
| `--color-secondary-dark` | `#d97706` | Hover states for warm elements |
| `--color-secondary-light` | `#fef3c7` | Warm background tints |

### Trip Status Colors

| Status | Badge BG | Badge Text | Semantic |
|--------|----------|------------|----------|
| **Pending** | `#fef3c7` (amber-100) | `#92400e` (amber-800) | Waiting, needs action |
| **Accepted** | `#dbeafe` (blue-100) | `#1e40af` (blue-800) | In progress, confirmed |
| **Completed** | `#dcfce7` (green-100) | `#166534` (green-800) | Done, fulfilled |

### Mobility Type Colors

| Type | Badge BG | Badge Text | Icon hint |
|------|----------|------------|-----------|
| **Ambulant** | `#dcfce7` (green-100) | `#166534` (green-800) | Walking figure |
| **Walking-Assisted** | `#fef3c7` (amber-100) | `#92400e` (amber-800) | Assisted walking |
| **Wheelchair** | `#dbeafe` (blue-100) | `#1e40af` (blue-800) | Wheelchair |

### Neutrals

| Token | Hex | Usage |
|-------|-----|-------|
| `--color-white` | `#ffffff` | Card backgrounds, page bg |
| `--color-gray-50` | `#f9fafb` | Page background |
| `--color-gray-100` | `#f3f4f6` | Subtle borders, dividers |
| `--color-gray-200` | `#e5e7eb` | Borders, separators |
| `--color-gray-400` | `#9ca3af` | Placeholder text, muted icons |
| `--color-gray-500` | `#6b7280` | Secondary text |
| `--color-gray-700` | `#374151` | Body text |
| `--color-gray-900` | `#111827` | Headings, primary text |

### Feedback

| Token | Hex | Usage |
|-------|-----|-------|
| `--color-error` | `#dc2626` | Errors, destructive actions |
| `--color-error-light` | `#fee2e2` | Error backgrounds |
| `--color-success` | `#16a34a` | Success states |
| `--color-success-light` | `#dcfce7` | Success backgrounds |

---

## Typography

### Font Stack

```css
font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
```

### Scale

| Element | Size | Weight | Line Height | Usage |
|---------|------|--------|-------------|-------|
| **H1** | 24px (1.5rem) | 700 | 1.3 | Page titles (Landing) |
| **H2** | 20px (1.25rem) | 600 | 1.35 | Section headers |
| **H3** | 16px (1rem) | 600 | 1.4 | Card titles, form labels |
| **Body** | 16px (1rem) | 400 | 1.5 | Default text |
| **Body Small** | 14px (0.875rem) | 400 | 1.5 | Secondary info, captions |
| **Caption** | 12px (0.75rem) | 400 | 1.4 | Timestamps, helper text |

All text uses `rem` units for scalability. Base font size is 16px.

---

## Spacing

Base unit: **4px**

| Token | Value | Usage |
|-------|-------|-------|
| `--space-1` | 4px | Tight internal padding |
| `--space-2` | 8px | Badge padding, icon gaps |
| `--space-3` | 12px | Form field internal padding |
| `--space-4` | 16px | Card padding, standard gaps |
| `--space-5` | 20px | Section spacing |
| `--space-6` | 24px | Page horizontal padding |
| `--space-8` | 32px | Section breaks |
| `--space-12` | 48px | Major section separation |

---

## Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| `--radius-sm` | 4px | Badges, small elements |
| `--radius-md` | 8px | Cards, inputs, buttons |
| `--radius-lg` | 12px | Large cards, modals |
| `--radius-full` | 9999px | Pill badges, rounded buttons |

---

## Shadows

| Token | Value | Usage |
|-------|-------|-------|
| `--shadow-sm` | `0 1px 2px rgba(0,0,0,0.05)` | Subtle lift (badges) |
| `--shadow-md` | `0 1px 3px rgba(0,0,0,0.1), 0 1px 2px rgba(0,0,0,0.06)` | Cards |
| `--shadow-lg` | `0 4px 6px rgba(0,0,0,0.1), 0 2px 4px rgba(0,0,0,0.06)` | Elevated elements |

---

## Component Specifications

### Landing Page Buttons

Two large role-selection buttons, stacked vertically on mobile.

| Property | Value |
|----------|-------|
| Width | 100% (max-width 400px) |
| Height | 80px |
| Padding | 16px 24px |
| Border Radius | 12px |
| Font Size | 18px, weight 600 |
| Background | `--color-primary` (Family), `--color-secondary` (Driver) |
| Text Color | `#ffffff` |
| Hover | darken 10%, slight shadow lift |
| Tap Target | Full button area (min 80px tall) |

### Tab Toggle (Family/Driver sub-navigation)

Horizontal toggle between two views (e.g., "New Request" / "My Requests").

| Property | Value |
|----------|-------|
| Container | Full width, `--color-gray-100` background, 4px border-radius |
| Tab Button | 50% width, 44px height, 14px font, weight 500 |
| Active Tab | `--color-white` background, `--shadow-sm`, `--color-primary` text |
| Inactive Tab | Transparent background, `--color-gray-500` text |
| Transition | background 150ms ease |

### Trip Card

Card displaying a single trip request in list views.

| Property | Value |
|----------|-------|
| Container | 100% width, `--color-white` bg, `--shadow-md`, `--radius-md` |
| Padding | 16px |
| Margin Bottom | 12px |
| Layout | Vertical stack |
| Top Row | Mobility badge (left) + Status badge (right), flex justify-between |
| Middle | Pickup/Dropoff with labels, 8px gap between rows |
| Bottom Row | Date/Time (left) + Estimated Cost (right), `--color-gray-500` text, 14px |
| Action Button | Full width, 44px height, `--radius-md`, appears when applicable |

### Status Badges

| Property | Value |
|----------|-------|
| Padding | 4px 10px |
| Border Radius | `--radius-full` (pill shape) |
| Font Size | 12px, weight 600, uppercase |
| Letter Spacing | 0.025em |
| Colors | Per trip status table above |

### Mobility Badges

| Property | Value |
|----------|-------|
| Padding | 4px 10px |
| Border Radius | `--radius-full` |
| Font Size | 12px, weight 500 |
| Colors | Per mobility type table above |

### Form Inputs (Trip Request Form)

| Property | Value |
|----------|-------|
| Width | 100% |
| Height | 48px (min) |
| Padding | 12px 16px |
| Border | 1px solid `--color-gray-200` |
| Border Radius | `--radius-md` |
| Font Size | 16px (prevents iOS zoom) |
| Focus | 2px solid `--color-primary`, `--color-primary-light` bg |
| Label | 14px, weight 500, `--color-gray-700`, 4px margin-bottom |
| Field Gap | 16px between fields |

### Action Buttons (Accept, Complete, Submit)

| Property | Value |
|----------|-------|
| Width | 100% |
| Height | 48px (min) |
| Padding | 12px 24px |
| Border Radius | `--radius-md` |
| Font Size | 16px, weight 600 |
| Primary | `--color-primary` bg, white text |
| Primary Hover | `--color-primary-dark` bg |
| Success (Complete) | `--color-success` bg, white text |
| Disabled | `--color-gray-200` bg, `--color-gray-400` text |

---

## UX Flow

### Screen 1: Landing Page (`/`)

```
+----------------------------------+
|                                  |
|      Moving Communities          |
|   Community Transport Service    |
|                                  |
|  +----------------------------+  |
|  |                            |  |
|  |   I need a ride (Family)   |  |
|  |                            |  |
|  +----------------------------+  |
|                                  |
|  +----------------------------+  |
|  |                            |  |
|  |   I can drive (Volunteer)  |  |
|  |                            |  |
|  +----------------------------+  |
|                                  |
+----------------------------------+
```

- App title and brief tagline
- Two large, vertically stacked buttons
- Family button uses primary blue, Driver button uses warm secondary
- Tapping navigates to `/family` or `/driver`

### Screen 2: Family Home (`/family`)

**Tab: New Request (default)**

```
+----------------------------------+
|  < Back    Moving Communities    |
+----------------------------------+
| [New Request] | [My Requests]    |
+----------------------------------+
|                                  |
|  Mobility Type                   |
|  [Ambulant] [Assisted] [Chair]   |
|                                  |
|  Pickup Location                 |
|  [____________________________]  |
|                                  |
|  Dropoff Location                |
|  [____________________________]  |
|                                  |
|  Date            Time            |
|  [__________]    [__________]    |
|                                  |
|  Est. Cost: $7.50 | 8 km         |
|                                  |
|  [    Submit Request    ]        |
|                                  |
+----------------------------------+
```

- Tab toggle at top to switch views
- Mobility type as three segmented buttons
- Free text inputs for pickup/dropoff
- Date and time pickers in a row
- Cost estimate updates as locations are filled
- Submit redirects to "My Requests" tab

**Tab: My Requests**

```
+----------------------------------+
|  < Back    Moving Communities    |
+----------------------------------+
| [New Request] | [My Requests]    |
+----------------------------------+
|                                  |
|  +----------------------------+  |
|  | Wheelchair        Pending  |  |
|  | From: 123 Marine Parade    |  |
|  | To: Parkway Parade Mall    |  |
|  | 15 Feb 2026, 10:30AM       |  |
|  | Est. $8.50                 |  |
|  +----------------------------+  |
|                                  |
|  +----------------------------+  |
|  | Ambulant        Completed  |  |
|  | From: Block 45 Marine Dr   |  |
|  | To: East Coast Park        |  |
|  | 14 Feb 2026, 2:00PM        |  |
|  | Est. $5.00                 |  |
|  +----------------------------+  |
|                                  |
+----------------------------------+
```

- List of submitted trips, newest first
- Each card shows mobility badge, status badge, locations, date/time, cost

### Screen 3: Driver Home (`/driver`)

**Tab: Available Trips (default)**

```
+----------------------------------+
|  < Back    Moving Communities    |
+----------------------------------+
| [Available] | [My Trips]         |
+----------------------------------+
|                                  |
|  +----------------------------+  |
|  | Walking-Assisted   Pending |  |
|  | From: Block 12 Marine Tce  |  |
|  | To: Marine Parade CC       |  |
|  | 16 Feb 2026, 9:00AM        |  |
|  | Est. $6.00                 |  |
|  |                            |  |
|  | [      Accept Trip      ]  |  |
|  +----------------------------+  |
|                                  |
+----------------------------------+
```

- Lists all pending trips
- Each card has an "Accept" button (primary blue, full width within card)
- Accepting moves trip to "My Trips" tab

**Tab: My Trips**

```
+----------------------------------+
|  < Back    Moving Communities    |
+----------------------------------+
| [Available] | [My Trips]         |
+----------------------------------+
|                                  |
|  +----------------------------+  |
|  | Wheelchair       Accepted  |  |
|  | From: 123 Marine Parade    |  |
|  | To: Parkway Parade Mall    |  |
|  | 15 Feb 2026, 10:30AM       |  |
|  | Est. $8.50                 |  |
|  |                            |  |
|  | [    Mark Complete     ]   |  |
|  +----------------------------+  |
|                                  |
+----------------------------------+
```

- Lists driver's accepted and completed trips
- Accepted trips show "Mark Complete" button (green)
- Completed trips show completed badge, no action button

---

## Accessibility Guidelines

### Tap Targets
- Minimum 44px x 44px for all interactive elements
- Buttons are minimum 48px tall
- Adequate spacing between adjacent targets (min 8px)

### Color Contrast
- All text meets WCAG AA minimum (4.5:1 for normal text, 3:1 for large text)
- Badge text on badge backgrounds meets contrast requirements
- Interactive elements distinguishable without color alone (text labels always present)

### Focus States
- All interactive elements show visible focus ring: `0 0 0 2px white, 0 0 0 4px --color-primary`
- Focus order follows logical reading order (top-to-bottom, left-to-right)
- Tab navigation works through all form fields and buttons

### Semantic HTML
- Use `<h1>` for page titles, `<h2>` for sections, `<h3>` for card/form labels
- Use `<nav>` for tab toggles with `role="tablist"` and `role="tab"`
- Use `<main>` for page content
- Use `<form>` with proper `<label>` elements for trip request
- Use `<button>` for actions (not `<div>` or `<a>`)
- Status and mobility badges use `aria-label` for screen readers

### Reduced Motion
- Respect `prefers-reduced-motion` media query
- Keep transitions minimal (150ms max for color/background changes)

### Form Accessibility
- All inputs have associated `<label>` elements
- Error messages linked with `aria-describedby`
- Required fields marked with `aria-required="true"`
- Input font size >= 16px to prevent iOS auto-zoom

---

## Responsive Breakpoints

| Breakpoint | Width | Layout Adjustment |
|------------|-------|-------------------|
| Mobile (default) | < 640px | Single column, full-width cards |
| Tablet | >= 640px | Max-width container (540px), centered |
| Desktop | >= 1024px | Max-width container (640px), centered |

The app is mobile-first. All layouts are single-column. Wider viewports simply center the content with a max-width container.
