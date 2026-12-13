import { useLanguage } from '../context/LanguageContext.jsx'
import { useEffect, useRef, useState } from 'react'
import './ImageGallery.css'

export default function ImageGallery({ images, className = '' }) {
  const { text } = useLanguage()
  const [selectedIndex, setSelectedIndex] = useState(null)
  const dialogRef = useRef(null)
  const triggerRef = useRef(null)
  const isOpen = selectedIndex !== null && Boolean(images[selectedIndex])
  const selectedImage = isOpen ? images[selectedIndex] : null

  useEffect(() => {
    if (!isOpen) return
    const dialog = dialogRef.current
    const previousOverflow = document.body.style.overflow
    dialog.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      dialog.close()
      document.body.style.overflow = previousOverflow
      triggerRef.current?.focus({ preventScroll: true })
    }
  }, [isOpen])

  function closePreview() {
    setSelectedIndex(null)
  }

  function changeImage(direction) {
    setSelectedIndex(current => current === null ? null : (current + direction + images.length) % images.length)
  }

  return (
    <>
      <div className={`match-gallery ${className}`}>
        {images.map((image, index) => (
          <figure className="gallery-item" key={image.src}>
            <button className="gallery-thumbnail" type="button" aria-haspopup="dialog" aria-label={`${text("Powiększ", "Enlarge")}: ${image.alt}`} onClick={event => { triggerRef.current = event.currentTarget; setSelectedIndex(index) }}>
              <img src={image.src} alt={image.alt} loading="lazy" />
            </button>
          </figure>
        ))}
      </div>
      <dialog
        className="image-preview"
        ref={dialogRef}
        aria-label={text("Galeria zdjęć", "Image gallery")}
        onCancel={event => { event.preventDefault(); closePreview() }}
        onClick={event => {
          if (event.target !== event.currentTarget) return
          const bounds = event.currentTarget.getBoundingClientRect()
          if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) closePreview()
        }}
        onKeyDown={event => {
          if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault()
            changeImage(event.key === 'ArrowLeft' ? -1 : 1)
          }
        }}
      >
        {selectedImage && (
          <>
            <button className="gallery-close" type="button" aria-label={text("Zamknij zdjęcie", "Close image")} onClick={closePreview} autoFocus>×</button>
            <img src={selectedImage.src} alt={selectedImage.alt} />
          </>
        )}
      </dialog>
    </>
  )
}
