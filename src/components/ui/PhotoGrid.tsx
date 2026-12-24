import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { gallery } from '../../content/library'

export function PhotoGrid({ preview = false }: { preview?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [index, setIndex] = useState(0)
  const photos = preview ? gallery.slice(0, 3) : gallery
  const photo = photos[index]
  const step = (amount: number) =>
    setIndex((prev) => (prev + amount + photos.length) % photos.length)

  if (!photos.length) return <p>Photos coming soon!</p>
  return (
    <>
      <div className="photos">
        {photos.map(({ src, label }, i) => (
          <button
            className="snapshot"
            key={src}
            onClick={() => {
              setIndex(i)
              dialog.current?.showModal()
            }}
          >
            <img src={src} alt={label} loading="lazy" />
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-label="Photo viewer"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close()
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1)
          if (e.key === 'ArrowLeft') step(-1)
        }}
      >
        <button className="close" onClick={() => dialog.current?.close()} aria-label="Close photo">
          <X />
        </button>
        <img src={photo.src} loading="lazy" alt={photo.label} />
        <div className="photo-controls">
          <button onClick={() => step(-1)} aria-label="Previous photo">
            <ChevronLeft />
          </button>
          <span aria-live="polite">
            {photo.label} · {index + 1} / {photos.length}
          </span>
          <button onClick={() => step(1)} aria-label="Next photo">
            <ChevronRight />
          </button>
        </div>
      </dialog>
    </>
  )
}
