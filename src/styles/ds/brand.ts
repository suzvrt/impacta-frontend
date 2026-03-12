/**
 * Design system: brand / wordmark typography
 * Token for the app name to keep a strong, consistent identity across navbar, footer, login, etc.
 * Color is not included — apply via className in context (e.g. white on dark bg, dark on light).
 *
 * The wordmark is rendered as two stacked lines:
 * IMPACTA (bold) on the first line and BRASIL (lighter) on the second.
 * This token controls the overall sizing and vertical rhythm; inner lines
 * are styled in the BrandName component.
 */

export const brand = {
  // Inline-flex stack with a bit of invisible padding so the logo
  // “breathes” inside a rectangular box in all contexts.
  name: 'inline-flex flex-col leading-snug text-xl sm:text-2xl tracking-tight px-3 py-1.5',
} as const;
