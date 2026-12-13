import { useLanguage } from '../context/LanguageContext.jsx'
import { useEffect, useState } from 'react'
import sunIcon from '../assets/icons/sun_static_white_icon.png'
import moonIcon from '../assets/icons/moon_static_white_icon.png'
import sunToMoon from '../assets/icons/sun_to_moon_white_icon.gif'
import moonToSun from '../assets/icons/moon_to_sun_white_icon.gif'
import './ThemeToggle.css'

function loadTheme() {
  try {
    return localStorage.getItem('theme') === 'light'
  } catch {
    return false
  }
}

export default function ThemeToggle() {
  const { text } = useLanguage()
  const [isLight, setIsLight] = useState(loadTheme)
  const [animationVersion, setAnimationVersion] = useState(0)

  useEffect(() => {
    document.documentElement.classList.toggle('light-theme', isLight)
    try {
      localStorage.setItem('theme', isLight ? 'light' : 'dark')
    } catch {
      // Motyw działa także bez dostępu do localStorage.
    }
  }, [isLight])

  const icon = animationVersion > 0
    ? `${isLight ? sunToMoon : moonToSun}?v=${animationVersion}`
    : isLight ? moonIcon : sunIcon
  const label = isLight ? text('Włącz ciemny motyw', 'Switch to dark theme') : text('Włącz jasny motyw', 'Switch to light theme')

  return (
    <div className="theme-controls">
      <button className="button theme-toggle" type="button" aria-label={label} title={label} onClick={() => {
        setIsLight(current => !current)
        setAnimationVersion(current => current + 1)
      }}>
        <img key={icon} src={icon} alt="" width="24" height="24" />
      </button>
    </div>
  )
}
