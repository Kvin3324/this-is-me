/** Géométrie partagée par les cercles du hero et ceux, en contour, du contact. */
export const VENN_VIEWBOX = '0 0 440 440'

export const VENN_CIRCLES = [
  { cx: 160, cy: 150, color: 'var(--orange)' },
  { cx: 300, cy: 150, color: 'var(--amber)' },
  { cx: 230, cy: 280, color: 'var(--pink)' },
] as const
