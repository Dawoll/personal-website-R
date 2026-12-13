import { useLanguage } from '../context/LanguageContext.jsx'
import plWhite from '../assets/icons/pl_white_icon.svg'
import plBlack from '../assets/icons/pl_black_icon.svg'
import ukWhite from '../assets/icons/uk_white_icon.svg'
import ukBlack from '../assets/icons/uk_black_icon.svg'

export default function LanguageToggle() {
  const { language, setLanguage, text } = useLanguage()
  const label = text('Zmień język na angielski', 'Switch language to Polish')
  return <button lang={language} className="button language-toggle" type="button" title={label} aria-label={label} onClick={() => setLanguage(language === 'pl' ? 'en' : 'pl')}>
    <img className="language-flag-dark" src={language === 'pl' ? plWhite : ukWhite} alt="" width="24" height="24" />
    <img className="language-flag-light" src={language === 'pl' ? plBlack : ukBlack} alt="" width="24" height="24" />
    {language.toUpperCase()}
  </button>
}
