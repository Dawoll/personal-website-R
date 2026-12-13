import { createContext, useContext, useEffect, useState } from 'react'
const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    try { return localStorage.getItem('language') === 'en' ? 'en' : 'pl' }
    catch { return 'pl' }
  })
  useEffect(() => {
    document.documentElement.lang = language
    try { localStorage.setItem('language', language) } catch { /* Zapis jest opcjonalny. */ }
  }, [language])
  function text(pl, en) { return language === 'pl' ? pl : en }
  return <LanguageContext.Provider value={{ language, setLanguage, text }}>{children}</LanguageContext.Provider>
}
export function useLanguage() { return useContext(LanguageContext) }
