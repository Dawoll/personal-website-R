import { useLanguage } from '../context/LanguageContext.jsx'
import './MediaSelectors.css'
import { useState } from 'react'
import animations from '../data/characterAnimations.js'

export default function CharacterAnimations() {
  const { text } = useLanguage()
  const [selectedId, setSelectedId] = useState('idle')
  const selectedAnimation = animations.find(animation => animation.id === selectedId)
  const labels = {"idle":"Idle","up":"Run up","left":"Run left","right":"Run right","down":"Run down","attack":"Knife attack"}
  const selectedLabel = text(selectedAnimation.label, labels[selectedId])

  return (
    <div className="animation-showcase">
      <div className="animation-preview"><div className="character-frame">
        <img src={selectedAnimation.src} alt={`${text("Postać gracza", "Player character")} - ${selectedLabel.toLowerCase()}`} />
      </div>
      <p className="animation-label" aria-live="polite">{selectedLabel}</p>
      </div>
      <div className="animation-buttons" role="group" aria-label={text("Wybierz animację postaci", "Choose a character animation")}>
        {animations.map(animation => (
          <button className="button" key={animation.id} type="button" aria-pressed={selectedId === animation.id} onClick={() => setSelectedId(animation.id)}>
            {text(animation.label, labels[animation.id])}
          </button>
        ))}
      </div>
    </div>
  )
}
