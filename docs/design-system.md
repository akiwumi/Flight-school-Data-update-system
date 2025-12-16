# Design System (from attached reference)

> This design system is reconstructed from the provided screenshot. Where exact values (especially hex colors) can’t be perfectly read from the image, tokens are marked **(approx)** and should be validated against your source of truth (e.g., Figma).

## Foundations

### Color

#### Brand colors

- **Brand / VI Red**: `#E60023` (**approx**)
- **Black**: `#000000`
- **White**: `#FFFFFF`

#### Neutral (grayscale)

The reference uses named neutrals. Map them to the closest hex values below (all **approx**):

| Token name | Hex |
|---|---|
| `neutral.950` (Woodsmoke) | `#111827` |
| `neutral.800` (Charcoal) | `#1F2937` |
| `neutral.600` (Raven) | `#6B7280` |
| `neutral.400` (Cadet) | `#9CA3AF` |
| `neutral.300` (Mischka) | `#D1D5DB` |
| `neutral.200` (Dusty Gray) | `#E5E7EB` |
| `neutral.100` (Ash) | `#F3F4F6` |
| `neutral.50` (Athens Gray) | `#F8FAFC` |

#### Support (secondary accents)

| Purpose | Token | Hex |
|---|---|---|
| **Success** (Fern Green) | `success.600` | `#16A34A` (**approx**) |
| **Success alt** (Persian Green) | `success.500` | `#10B981` (**approx**) |
| **Warning** (Saffron) | `warning.500` | `#F59E0B` (**approx**) |
| **Info** (Cornflower) | `info.500` | `#4F7DF3` (**approx**) |
| **Danger** | `danger.600` | `#DC2626` (**approx**) |

#### Semantic color roles

- **Text**
  - `text.primary`: `neutral.950`
  - `text.secondary`: `neutral.600`
  - `text.inverse`: `white`
- **Surface**
  - `surface.default`: `white`
  - `surface.subtle`: `neutral.50`
  - `surface.muted`: `neutral.100`
- **Borders**
  - `border.default`: `neutral.200`
  - `border.strong`: `neutral.300`
- **Focus ring**
  - `focus.ring`: `info.500` at 35% alpha

### Typography

#### Fonts

- **Primary (Display)**: `Visuelt Pro` (fallback: `Inter`, `system-ui`, `-apple-system`, `Segoe UI`, `Roboto`, `Arial`, `sans-serif`)
- **Secondary (UI/Text)**: `Inter` (fallback: `system-ui`, `-apple-system`, `Segoe UI`, `Roboto`, `Arial`, `sans-serif`)

#### Type scale (recommended)

| Style | Size / Line | Weight | Usage |
|---|---:|---:|---|
| `display.lg` | 48 / 56 | 700 | Marketing hero / big headers |
| `display.md` | 40 / 48 | 700 | Page title |
| `h1` | 32 / 40 | 700 | Section title |
| `h2` | 24 / 32 | 700 | Sub-section |
| `h3` | 20 / 28 | 600 | Card title |
| `body.lg` | 16 / 24 | 400 | Default body |
| `body.md` | 14 / 20 | 400 | Dense body |
| `label` | 12 / 16 | 600 | Field labels, captions |

#### Typographic rules

- **Headings**: Prefer `Visuelt Pro` for `display.*` + `h1/h2`; use `Inter` for UI labels and body text.
- **Line length**: Target 60–90 characters for body text.
- **Emphasis**: Use weight before size; avoid more than 2 weights per block.

### Layout

#### Grid

- **Desktop**: 12-column grid
  - Max content width: 1200–1280px
  - Gutter: 24px
  - Outer margin: 80px (min 24px on small screens)
- **Tablet**: 8 columns, 16–24px gutters
- **Mobile**: 4 columns, 16px gutters, 16px margins

#### Spacing scale (4pt system)

`0, 2, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64`

### Shape & Elevation

#### Radii

- `radius.sm`: 6px
- `radius.md`: 8px
- `radius.lg`: 12px
- `radius.xl`: 16px

#### Shadows

- `elevation.1`: `0 1px 2px rgba(0,0,0,.06)`
- `elevation.2`: `0 4px 12px rgba(0,0,0,.10)`
- `elevation.3`: `0 10px 24px rgba(0,0,0,.12)`

## Components

### Buttons

#### Sizes

| Size | Height | Padding (x) | Text |
|---|---:|---:|---|
| `sm` | 32px | 12px | `body.md` / 600 |
| `md` | 40px | 16px | `body.lg` / 600 |
| `lg` | 48px | 20px | `body.lg` / 600 |

#### Variants

- **Primary**: background `brand.red`, text `white`
- **Secondary**: background `info.500`, text `white` (**approx; screenshot shows a blue button set**)
- **Tertiary (neutral)**: background `neutral.950`, text `white` (or outline if you prefer)
- **Ghost**: transparent background, text `text.primary`, hover surface `neutral.100`
- **Danger**: background `danger.600`, text `white`

#### States

- **Hover**: darken background by ~6–8%
- **Active**: darken by ~10–12%
- **Disabled**: background `neutral.200`, text `neutral.400`, no shadow, `cursor: not-allowed`
- **Focus**: 2px ring `focus.ring` + 1px outline `info.500`

#### Icon buttons

- Square sizes: 32 / 40 / 48
- Icon size: 16 / 20 / 20

### Inputs (Text field)

- Height: 40px (md)
- Radius: `radius.md` (8px)
- Border: 1px `border.default`
- Background: `surface.default`
- Placeholder: `text.secondary`
- Helper text: 12px `text.secondary`
- **Focus**: border `info.500` + ring `focus.ring`
- **Error**: border `danger.600`, helper text `danger.600`

### Select (Single / Multi)

- Same sizing + borders as inputs
- Menu surface: `surface.default` + `elevation.2`
- Option height: 36–40px
- Selected option: background `neutral.100`
- Multi-select tokens (chips): radius 999px, bg `neutral.100`, text `text.primary`

### Checkbox

- Box: 16px, radius 4px
- Border: `border.strong`
- Checked: fill `info.500` (or `brand.red` if you want brand-driven selection)
- Focus ring as per foundation

### Phone input (Country code + number)

- **Country selector**: leading segment (left), width 96–120px
- **Number**: trailing segment (right), flex-grow
- Divider between segments: 1px `border.default`

### Cards

- Surface: `surface.default`
- Border: 1px `border.default`
- Radius: `radius.lg`
- Padding: 16–24px
- Optional shadow: `elevation.1` for lifted cards

### Tables

- Header row: `surface.subtle`, text `text.secondary`, 12px/600
- Row height: 44–52px
- Row divider: 1px `border.default`
- Hover: `neutral.50`

### Alerts / Toasts

- Success: left accent `success.600`
- Warning: left accent `warning.500`
- Error: left accent `danger.600`
- Info: left accent `info.500`
- Layout: icon + title + message + optional action

## Patterns

### Layering

- **Background**: `surface.subtle`
- **Content**: `surface.default`
- **Floating** (menus, tooltips): `surface.default` + `elevation.2/3`

### Accessibility

- **Contrast**: aim for WCAG AA (4.5:1 normal text, 3:1 large text)
- **Keyboard**: all controls reachable with Tab, visible focus ring always shown
- **Touch targets**: minimum 44x44px on mobile for primary actions

## Implementation

The accompanying token files live in:

- `design-tokens/tokens.json`
- `design-tokens/tokens.css`
- `design-tokens/tokens.ts`

If you tell me your UI stack (Tailwind, MUI, Chakra, plain CSS, etc.), I can generate stack-specific config from these tokens.


