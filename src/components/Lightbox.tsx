import { X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import type { Image } from '../data/projects'

type Props = { image: Image | null; onClose: () => void }

// Larger view of a project image, on the native modal <dialog>: the browser handles Escape,
// keeps focus inside, makes the page behind inert and returns focus to the opener on close.
// Page scroll is locked by the html:has(dialog[open]) rule in index.css.
export default function Lightbox({ image, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    if (image && !dialog.current?.open) dialog.current?.showModal()
  }, [image])

  return (
    <dialog
      ref={dialog}
      aria-label={image?.alt}
      onClose={onClose}
      // The dialog fills the screen; a click on it (not on the image or button) is a click outside the image.
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      className="m-0 h-full max-h-none w-full max-w-none items-center justify-center bg-transparent p-4 pt-18 backdrop:bg-black/85 open:flex sm:p-18"
    >
      <button
        type="button"
        autoFocus
        aria-label="Close image"
        onClick={() => dialog.current?.close()}
        className="fixed top-4 right-4 grid size-11 place-items-center rounded-full bg-black/60 text-white transition-colors hover:bg-black/80"
      >
        <X className="size-6" aria-hidden />
      </button>
      {image && (
        // width/height are the real pixel size, so the image shrinks to fit but never upscales.
        <img
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          className="h-auto max-h-full w-auto max-w-full rounded-xl bg-white object-contain"
        />
      )}
    </dialog>
  )
}
