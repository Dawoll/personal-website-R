import { useLanguage } from '../context/LanguageContext.jsx'
import './MediaSelectors.css'
import { useEffect, useRef, useState } from 'react'

export default function VideoCarousel({ videos }) {
  const { text } = useLanguage()
  const videoRef = useRef(null)
  const continuePlayback = useRef(false)
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    if (continuePlayback.current) {
      continuePlayback.current = false
      videoRef.current?.play().catch(() => {})
    }
  }, [selectedIndex])

  function selectVideo(index) {
    if (index === selectedIndex) return
    setSelectedIndex(index)
    setHasError(false)
  }

  if (videos.length === 0) return <p>{text("Brak nagrań.", "No clips available.")}</p>

  const selectedVideo = videos[selectedIndex]

  return (
    <div className="recordings-layout">
      <div className="recording-player"><div className="video-carousel">
        <button className="button" type="button" aria-label={text("Poprzedni film", "Previous video")} onClick={() => selectVideo((selectedIndex - 1 + videos.length) % videos.length)}>❮</button>
        <video ref={videoRef} onEnded={() => {
          if (videos.length > 1) {
            continuePlayback.current = true
            selectVideo((selectedIndex + 1) % videos.length)
          }
        }} key={selectedVideo.id} controls playsInline preload="metadata" aria-label={selectedVideo.title} onError={() => setHasError(true)}>
          <source src={selectedVideo.src} type="video/mp4" onError={() => setHasError(true)} />{text("\n          Twoja przeglądarka nie obsługuje odtwarzania filmów.\n        ", " Your browser does not support video playback. ")}</video>
        <button className="button" type="button" aria-label={text("Następny film", "Next video")} onClick={() => selectVideo((selectedIndex + 1) % videos.length)}>❯</button>
      </div>
      {hasError && <p role="alert">{text("Nie udało się odtworzyć filmu. ", "The video could not be played. ")}<a href={selectedVideo.src}>{text("Otwórz nagranie", "Open video")}</a>.</p>}
      </div>
      <div className="video-tabs" role="group" aria-label={text("Wybierz nagranie", "Choose a video")} onKeyDown={event => {
        let nextIndex
        if ((event.key === 'ArrowRight' || event.key === 'ArrowDown')) nextIndex = (selectedIndex + 1) % videos.length
        if ((event.key === 'ArrowLeft' || event.key === 'ArrowUp')) nextIndex = (selectedIndex - 1 + videos.length) % videos.length
        if (event.key === 'Home') nextIndex = 0
        if (event.key === 'End') nextIndex = videos.length - 1
        if (nextIndex === undefined) return
        event.preventDefault()
        selectVideo(nextIndex)
        event.currentTarget.querySelectorAll('button')[nextIndex].focus()
      }}>
        {videos.map((video, index) => (
          <button key={video.id} className="button" type="button" aria-label={`#${index + 1} ${video.title}`} title={video.title} aria-pressed={index === selectedIndex} onClick={() => selectVideo(index)}><span className="clip-label">#{index + 1}<span className="clip-title"> {video.title}</span></span></button>
        ))}
      </div>
    </div>
  )
}
