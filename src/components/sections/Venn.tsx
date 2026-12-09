import styles from './Venn.module.css'
import { VENN_CIRCLES, VENN_VIEWBOX } from './vennGeometry'

const ANIMATIONS = [styles.c1, styles.c2, styles.c3]

const LABELS = [
  { x: 100, y: 140, text: 'Produit' },
  { x: 362, y: 140, text: 'IA' },
  { x: 230, y: 392, text: 'Front' },
]

/** Produit, IA et Front se recoupent sur « PE » (Product Engineer). Décoratif. */
export function Venn() {
  return (
    <svg className={styles.venn} viewBox={VENN_VIEWBOX} aria-hidden="true" focusable="false">
      {VENN_CIRCLES.map(({ cx, cy, color }, index) => (
        <circle key={color} className={ANIMATIONS[index]} cx={cx} cy={cy} r={130} fill={color} />
      ))}
      <g className={styles.label}>
        {LABELS.map(({ text, ...position }) => (
          <text key={text} {...position}>
            {text}
          </text>
        ))}
      </g>
      <text className={styles.core} x={230} y={206}>
        PE
      </text>
    </svg>
  )
}
