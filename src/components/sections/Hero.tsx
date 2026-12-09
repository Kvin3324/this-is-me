import { content } from '../../data/content'
import { cx } from '../../utils/cx'
import { Button } from '../ui/Button'
import { ButtonGroup } from '../ui/ButtonGroup'
import styles from './Hero.module.css'
import { Venn } from './Venn'

const { hero, ui } = content

export function Hero() {
  return (
    <section className={cx('wrap', styles.hero)} id="top" aria-labelledby="hero-title">
      <div>
        <h1 className={styles.title} id="hero-title">
          {hero.before}
          <span className={styles.highlight}>{hero.highlight}</span>
          {hero.after}
        </h1>
        <p className={styles.lead}>{hero.lead}</p>
        <ButtonGroup>
          <Button href="#travaux" variant="main">
            {hero.primary}
          </Button>
          <Button href="#contact" variant="ghost">
            {ui.contact}
          </Button>
        </ButtonGroup>
      </div>
      <Venn />
    </section>
  )
}
