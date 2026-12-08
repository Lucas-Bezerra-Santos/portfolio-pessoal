import { useEffect, useState } from 'react'
import type { Language } from '../content/portfolioCopy'

type Theme = 'light' | 'dark'

const LANGUAGE_STORAGE_KEY = 'portfolio-language'
const THEME_STORAGE_KEY = 'portfolio-theme-v2'

function getInitialLanguage(): Language {
  return window.localStorage.getItem(LANGUAGE_STORAGE_KEY) === 'en' ? 'en' : 'pt'
}

function getInitialTheme(): Theme {
  return window.localStorage.getItem(THEME_STORAGE_KEY) === 'light' ? 'light' : 'dark'
}

export function usePortfolioPreferences() {
  const [language, setLanguage] = useState<Language>(getInitialLanguage)
  const [theme, setTheme] = useState<Theme>(getInitialTheme)

  useEffect(() => {
    document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en'
    document.title =
      language === 'pt'
        ? 'Lucas Bezerra dos Santos — Engenharia Full Stack'
        : 'Lucas Bezerra dos Santos — Full-Stack Software Engineering'

    document
      .querySelector('meta[name="description"]')
      ?.setAttribute(
        'content',
        language === 'pt'
          ? 'Lucas Bezerra dos Santos — Engenheiro de Software Sênior full stack com experiência em AWS, observabilidade e analytics.'
          : 'Lucas Bezerra dos Santos — Senior full-stack Software Engineer with experience in AWS, observability, and analytics.'
      )
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language)
  }, [language])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'dark' ? '#071d24' : '#e4efeb')
    window.localStorage.setItem(THEME_STORAGE_KEY, theme)
  }, [theme])

  return { language, setLanguage, theme, setTheme }
}
