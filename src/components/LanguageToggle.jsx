import { useLanguage } from '../context/LanguageContext.jsx'
export default function LanguageToggle() {
  const { language, setLanguage } = useLanguage()
  return <div className="language-switch" role="group" aria-label="Language / Język">
    <button className="button" type="button" lang="pl" aria-label="Polski" aria-pressed={language === 'pl'} onClick={() => setLanguage('pl')}>PL</button>
    <button className="button" type="button" lang="en" aria-label="English" aria-pressed={language === 'en'} onClick={() => setLanguage('en')}>EN</button>
  </div>
}
