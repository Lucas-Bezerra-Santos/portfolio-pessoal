import { useEffect, useState } from 'react'
import type { Language } from '../content/portfolioCopy'

type Theme = 'light' | 'dark'

const THEME_STORAGE_KEY = 'portfolio-theme-v2'

function getInitialLanguage(): Language {
  return window.location.pathname.startsWith('/en') ? 'en' : 'pt'
}

function getInitialTheme(): Theme {
  return window.localStorage.getItem(THEME_STORAGE_KEY) === 'light' ? 'light' : 'dark'
}

export function usePortfolioPreferences() {
  const [language] = useState<Language>(getInitialLanguage)
  const [theme, setTheme] = useState<Theme>(getInitialTheme)
  const changeLanguage = (nextLanguage: Language) => {
    if (nextLanguage === language) return
    window.location.assign(nextLanguage === 'en' ? '/en/' : '/')
  }

  useEffect(() => {
    const isPortuguese = language === 'pt'
    const title = isPortuguese
      ? 'Lucas Bezerra dos Santos — Engenheiro de Software Sênior'
      : 'Lucas Bezerra dos Santos — Senior Software Engineer'
    const description = isPortuguese
      ? 'Lucas Bezerra dos Santos é Engenheiro de Software Sênior, especialista em frontend, React, arquitetura de plataformas educacionais, AWS e observabilidade.'
      : 'Lucas Bezerra dos Santos is a Senior Software Engineer focused on frontend, React, education platform architecture, AWS, and observability.'
    const socialDescription = isPortuguese
      ? 'Engenharia frontend e full stack para modernizar plataformas educacionais em produção. Experiência com React, Node.js, Kotlin, AWS e observabilidade.'
      : 'Frontend and full-stack engineering for modernizing education platforms in production. Experience with React, Node.js, Kotlin, AWS, and observability.'

    document.documentElement.lang = isPortuguese ? 'pt-BR' : 'en'
    document.title = title
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', title)
    document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute('content', socialDescription)
    document
      .querySelector('meta[property="og:locale"]')
      ?.setAttribute('content', isPortuguese ? 'pt_BR' : 'en_US')
    document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', title)
    document
      .querySelector('meta[name="twitter:description"]')
      ?.setAttribute('content', socialDescription)
  }, [language])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'dark' ? '#071d24' : '#e4efeb')
    window.localStorage.setItem(THEME_STORAGE_KEY, theme)
  }, [theme])

  return { language, setLanguage: changeLanguage, theme, setTheme }
}
