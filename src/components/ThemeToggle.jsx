import { useEffect, useState } from 'react'
import './ThemeToggle.css'

function loadTheme() {
  try {
    return localStorage.getItem('theme') === 'light'
  } catch {
    return false
  }
}

export default function ThemeToggle() {
  const [isLight, setIsLight] = useState(loadTheme)

  useEffect(() => {
    document.documentElement.classList.toggle('light-theme', isLight)
    try {
      localStorage.setItem('theme', isLight ? 'light' : 'dark')
    } catch {
      // Motyw działa również przy zablokowanym zapisie w przeglądarce.
    }
  }, [isLight])

  return (
    <div className="theme-controls">
      <button className="button" type="button" aria-pressed={isLight} aria-label="Jasny motyw" onClick={() => setIsLight(current => !current)}>
        {isLight ? '☾ Ciemny motyw' : '☀ Jasny motyw'}
      </button>
    </div>
  )
}
