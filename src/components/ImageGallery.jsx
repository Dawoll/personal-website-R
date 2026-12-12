import { useEffect, useRef, useState } from 'react'
import './ImageGallery.css'

export default function ImageGallery({ images, className = '' }) {
  const [selectedImage, setSelectedImage] = useState(null)
  const dialogRef = useRef(null)

  useEffect(() => {
    if (!selectedImage) return

    const dialog = dialogRef.current
    const previousOverflow = document.body.style.overflow
    dialog.showModal()
    document.body.style.overflow = 'hidden'

    return () => {
      dialog.close()
      document.body.style.overflow = previousOverflow
    }
  }, [selectedImage])

  function closePreview() {
    setSelectedImage(null)
  }

  return (
    <>
      <div className={`match-gallery ${className}`}>
        {images.map(image => (
          <button
            className="gallery-thumbnail"
            type="button"
            key={image.src}
            aria-label={`Powiększ: ${image.alt}`}
            onClick={() => setSelectedImage(image)}
          >
            <img src={image.src} alt={image.alt} loading="lazy" />
          </button>
        ))}
      </div>
      <dialog
        className="image-preview"
        ref={dialogRef}
        aria-label={selectedImage?.alt || 'Podgląd zdjęcia'}
        onCancel={event => {
          event.preventDefault()
          closePreview()
        }}
        onClick={event => {
          if (event.target === event.currentTarget) closePreview()
        }}
      >
        {selectedImage && (
          <div className="image-preview-content">
            <button className="button" type="button" onClick={closePreview} autoFocus>
              Zamknij
            </button>
            <img src={selectedImage.src} alt={selectedImage.alt} />
          </div>
        )}
      </dialog>
    </>
  )
}
