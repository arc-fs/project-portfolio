import { X } from 'lucide-react'
import { useEffect, useRef, type ReactNode, type SyntheticEvent } from 'react'

type Props = {
  open: boolean
  labelledBy: string // id of the title inside the details
  wide?: boolean
  returnFocusTo: HTMLElement | null // the card button that opened it
  onClose: () => void
  children: ReactNode
}

// Project details modal on the native <dialog>. React's `open` is the source of truth; the browser
// reports closes (Escape, close button, backdrop click) through the `close` event, which syncs it back.
// Page scroll is locked by the html:has(dialog[open]) rule in index.css.
export default function ProjectDialog({ open, labelledBy, wide, returnFocusTo, onClose, children }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const body = useRef<HTMLDivElement>(null)

  // Compare and correct, so running twice (Strict Mode) never calls showModal() on an open dialog.
  useEffect(() => {
    const d = dialog.current
    if (!d) return
    if (open && !d.open) {
      d.showModal()
      body.current?.scrollTo(0, 0) // the browser keeps the last scroll position; only works once shown
      closeButton.current?.focus()
    } else if (!open && d.open) {
      d.close()
    }
  }, [open])

  // React also delivers a nested dialog's (Lightbox's) cancel/close events here; only react to our own.
  const own = (e: SyntheticEvent) => e.target === e.currentTarget

  return (
    <dialog
      ref={dialog}
      aria-labelledby={labelledBy}
      // Escape fires `cancel`, then the browser closes the dialog and fires `close`. `cancel` is deliberately
      // not intercepted (no preventDefault): every way of closing ends in this one `close` handler.
      onClose={(e) => {
        if (!own(e)) return
        // Explicit, because Safari doesn't focus a button on mouse click, so native focus return can miss it.
        returnFocusTo?.focus({ preventScroll: true })
        onClose()
      }}
      // The dialog fills the screen around the panel; a click on it directly is a click outside the panel.
      onClick={(e) => own(e) && e.currentTarget.close()}
      className="project-dialog m-0 h-full max-h-none w-full max-w-none items-center justify-center bg-transparent p-0 text-ink backdrop:bg-black/70 backdrop:backdrop-blur-sm open:flex sm:p-8"
    >
      <div
        className={`project-panel relative flex h-full w-full flex-col overflow-hidden border-line bg-stage sm:h-auto sm:max-h-[90svh] sm:rounded-2xl sm:border ${
          wide ? 'sm:max-w-5xl' : 'sm:max-w-3xl'
        }`}
      >
        <button
          ref={closeButton}
          type="button"
          aria-label="Close project details"
          onClick={() => dialog.current?.close()}
          className="absolute top-3 right-3 z-10 grid size-11 cursor-pointer place-items-center rounded-full bg-stage/80 text-muted backdrop-blur transition-colors hover:bg-ink/10 hover:text-ink"
        >
          <X className="size-6" aria-hidden />
        </button>
        <div ref={body} className="overflow-y-auto px-6 pt-16 pb-10 sm:px-10 sm:pt-12 sm:pb-12">{children}</div>
      </div>
    </dialog>
  )
}
