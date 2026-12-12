import { useState } from 'react'

export default function VideoCarousel({ videos }) {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [hasError, setHasError] = useState(false)

  function selectVideo(index) {
    setSelectedIndex(index)
    setHasError(false)
  }

  if (videos.length === 0) return <p>Brak nagrań.</p>

  const selectedVideo = videos[selectedIndex]

  return (
    <div className="recordings-layout">
      <div className="video-carousel">
        <button className="button" type="button" aria-label="Poprzedni film" onClick={() => selectVideo((selectedIndex - 1 + videos.length) % videos.length)}>❮</button>
        <video key={selectedVideo.id} controls playsInline preload="metadata" aria-label={selectedVideo.title} onError={() => setHasError(true)}>
          <source src={selectedVideo.src} type="video/mp4" />
          Twoja przeglądarka nie obsługuje odtwarzania filmów.
        </video>
        <button className="button" type="button" aria-label="Następny film" onClick={() => selectVideo((selectedIndex + 1) % videos.length)}>❯</button>
      </div>
      <p className="video-caption" aria-live="polite">{selectedVideo.title} ({selectedIndex + 1}/{videos.length})</p>
      {hasError && <p role="alert">Nie udało się odtworzyć filmu. <a href={selectedVideo.src}>Otwórz nagranie</a>.</p>}
      <div className="video-tabs" role="group" aria-label="Wybierz nagranie" onKeyDown={event => {
        let nextIndex
        if (event.key === 'ArrowRight') nextIndex = (selectedIndex + 1) % videos.length
        if (event.key === 'ArrowLeft') nextIndex = (selectedIndex - 1 + videos.length) % videos.length
        if (event.key === 'Home') nextIndex = 0
        if (event.key === 'End') nextIndex = videos.length - 1
        if (nextIndex === undefined) return
        event.preventDefault()
        selectVideo(nextIndex)
        event.currentTarget.querySelectorAll('button')[nextIndex].focus()
      }}>
        {videos.map((video, index) => (
          <button key={video.id} className="button" type="button" aria-label={video.title} aria-pressed={index === selectedIndex} onClick={() => selectVideo(index)}>{index + 1}</button>
        ))}
      </div>
    </div>
  )
}
