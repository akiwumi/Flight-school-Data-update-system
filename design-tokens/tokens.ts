/**
 * Design tokens reconstructed from the reference screenshot.
 * Source of truth: `design-tokens/tokens.json`
 *
 * Notes:
 * - Some values are approximate; validate against Figma when available.
 * - Keep this file ergonomic for app code; do not duplicate every token here if you later adopt a token build step.
 */
export const tokens = {
  color: {
    brand: {
      red: "#E60023",
      black: "#000000",
      white: "#FFFFFF"
    },
    neutral: {
      50: "#F8FAFC",
      100: "#F3F4F6",
      200: "#E5E7EB",
      300: "#D1D5DB",
      400: "#9CA3AF",
      600: "#6B7280",
      800: "#1F2937",
      950: "#111827"
    },
    success: { 500: "#10B981", 600: "#16A34A" },
    warning: { 500: "#F59E0B" },
    info: { 500: "#4F7DF3" },
    danger: { 600: "#DC2626" },
    text: {
      primary: "#111827",
      secondary: "#6B7280",
      inverse: "#FFFFFF"
    },
    surface: {
      default: "#FFFFFF",
      subtle: "#F8FAFC",
      muted: "#F3F4F6"
    },
    border: {
      default: "#E5E7EB",
      strong: "#D1D5DB"
    },
    focus: {
      ring: "rgba(79, 125, 243, 0.35)"
    }
  },
  typography: {
    fontFamily: {
      display:
        'Visuelt Pro, Inter, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif',
      ui: 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif'
    },
    weight: { regular: 400, semibold: 600, bold: 700 }
  },
  space: {
    0: "0px",
    2: "2px",
    4: "4px",
    8: "8px",
    12: "12px",
    16: "16px",
    20: "20px",
    24: "24px",
    32: "32px",
    40: "40px",
    48: "48px",
    64: "64px"
  },
  radius: { sm: "6px", md: "8px", lg: "12px", xl: "16px", pill: "999px" },
  shadow: {
    1: "0 1px 2px rgba(0,0,0,.06)",
    2: "0 4px 12px rgba(0,0,0,.10)",
    3: "0 10px 24px rgba(0,0,0,.12)"
  },
  component: {
    button: {
      height: { sm: "32px", md: "40px", lg: "48px" },
      paddingX: { sm: "12px", md: "16px", lg: "20px" },
      radius: "8px"
    },
    input: { height: "40px", radius: "8px", borderWidth: "1px" }
  }
} as const;

export type Tokens = typeof tokens;


