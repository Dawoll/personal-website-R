import { useEffect, useState } from 'react'
import './ThemeToggle.css'

export default function ThemeToggle() {
  const [isLight, setIsLight] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('light-theme', isLight)
  }, [isLight])

  return (
    <div className="theme-controls">
      <button className="button" type="button" aria-pressed={isLight} aria-label="Jasny motyw" onClick={() => setIsLight(current => !current)}>
        {isLight ? '☾ Ciemny motyw' : '☀ Jasny motyw'}
      </button>
    </div>
  )
}
