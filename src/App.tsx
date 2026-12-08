import { MotionConfig, useReducedMotion } from 'framer-motion'
import { useCallback, useState } from 'react'
import styles from './App.module.css'
import { PortfolioSections } from './components/PortfolioSections'
import { content } from './content/portfolioCopy'
import { useAnchorNavigation } from './hooks/useAnchorNavigation'
import { usePortfolioPreferences } from './hooks/usePortfolioPreferences'

function App() {
  const { language, setLanguage, theme, setTheme } = usePortfolioPreferences()
  const reducedMotion = useReducedMotion() ?? false
  const t = content[language]
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = useCallback(() => setMenuOpen(false), [])
  useAnchorNavigation(reducedMotion, closeMenu)

  return (
    <MotionConfig reducedMotion="user">
      <div>
        <a className={styles.skipLink} href="#main">
          {t.skip}
        </a>
        <header className={styles.header}>
          <a className={styles.brand} href="#top" aria-label="Lucas Bezerra dos Santos — início">
            <span className={styles.brandMark}>LB</span>
            <span className={styles.brandName}>Lucas Bezerra dos Santos</span>
          </a>
          <nav
            id="primary-navigation"
            className={`${styles.nav} ${menuOpen ? styles.navOpen : ''}`}
            aria-label={language === 'pt' ? 'Navegação principal' : 'Main navigation'}
          >
            <a href="#cases">{t.navCases}</a>
            <a href="#about">{t.navAbout}</a>
            <a href="#contact">{t.navContact}</a>
          </nav>
          <div className={styles.preferences}>
            <button
              className={styles.languageButton}
              type="button"
              onClick={() => setLanguage(language === 'pt' ? 'en' : 'pt')}
              aria-label={language === 'pt' ? t.langToEn : t.langToPt}
            >
              {language === 'pt' ? 'EN' : 'PT'}
            </button>
            <button
              className={styles.themeButton}
              type="button"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              aria-label={theme === 'dark' ? t.themeToLight : t.themeToDark}
              title={theme === 'dark' ? t.themeToLight : t.themeToDark}
            >
              <span aria-hidden="true">{theme === 'dark' ? '☼' : '◐'}</span>
            </button>
          </div>
          <button
            className={`${styles.menuToggle} ${menuOpen ? styles.menuToggleOpen : ''}`}
            type="button"
            aria-label={menuOpen ? t.closeMenu : t.openMenu}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((isOpen) => !isOpen)}
          >
            <span />
            <span />
            <span />
          </button>
        </header>

        <PortfolioSections language={language} reducedMotion={reducedMotion} />

        <footer className={styles.footer}>
          <a className={styles.footerBrand} href="#top">
            LB<span>.</span>
          </a>
          <span>© {new Date().getFullYear()} Lucas Bezerra dos Santos</span>
          <span>{t.footer}</span>
          <a href="#top">{t.top} ↑</a>
        </footer>
      </div>
    </MotionConfig>
  )
}

export default App
