import styles from './App.module.css'
import { Approach } from './components/sections/Approach'
import { Career } from './components/sections/Career'
import { Contact } from './components/sections/Contact'
import { Expertise } from './components/sections/Expertise'
import { Header } from './components/sections/Header'
import { Hero } from './components/sections/Hero'
import { Keywords } from './components/sections/Keywords'
import { Work } from './components/sections/Work'
import { useContent } from './i18n/LocaleContext'

export default function App() {
  const { ui } = useContent()
  return (
    <>
      <a className={styles.skip} href="#contenu">
        {ui.skip}
      </a>
      <Header />
      <main id="contenu" tabIndex={-1} className={styles.main}>
        <Hero />
        <Keywords />
        <Approach />
        <Work />
        <Expertise />
        <Career />
      </main>
      <Contact />
    </>
  )
}
