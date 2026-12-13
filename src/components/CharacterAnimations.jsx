import './MediaSelectors.css'
import { useState } from 'react'
import animations from '../data/characterAnimations.js'

export default function CharacterAnimations() {
  const [selectedId, setSelectedId] = useState('idle')
  const selectedAnimation = animations.find(animation => animation.id === selectedId)

  return (
    <div className="animation-showcase">
      <div className="animation-preview"><div className="character-frame">
        <img src={selectedAnimation.src} alt={`Postać gracza — ${selectedAnimation.label.toLowerCase()}`} />
      </div>
      <p className="animation-label" aria-live="polite">{selectedAnimation.label}</p>
      </div>
      <div className="animation-buttons" role="group" aria-label="Wybierz animację postaci">
        {animations.map(animation => (
          <button className="button" key={animation.id} type="button" aria-pressed={selectedId === animation.id} onClick={() => setSelectedId(animation.id)}>
            {animation.label}
          </button>
        ))}
      </div>
    </div>
  )
}
