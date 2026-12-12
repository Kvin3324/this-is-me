import { useContent } from '../../i18n/LocaleContext'
import styles from './Venn.module.css'
import { VENN_CIRCLES, VENN_VIEWBOX } from './vennGeometry'

const ANIMATIONS = [styles.c1, styles.c2, styles.c3]

/** Produit, IA et Front se recoupent sur « PE » (Product Engineer). Décoratif. */
export function Venn() {
  const { venn } = useContent().hero
  const labels = [
    { x: 100, y: 140, text: venn.product },
    { x: 362, y: 140, text: venn.ai },
    { x: 230, y: 376, text: venn.front },
  ]

  return (
    <svg className={styles.venn} viewBox={VENN_VIEWBOX} aria-hidden="true" focusable="false">
      {VENN_CIRCLES.map(({ cx, cy, color }, index) => (
        <circle key={color} className={ANIMATIONS[index]} cx={cx} cy={cy} r={130} fill={color} />
      ))}
      <g className={styles.label}>
        {labels.map(({ text, ...position }) => (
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
