const year = new Date().getFullYear()

// The coin's reeded edge above one plain, centred line. No "back to top" link: the FloatingCoin already
// links to #top down here.
export default function Footer() {
  return (
    <footer className="mx-auto max-w-6xl px-6 pb-8 text-center">
      <div aria-hidden className="coin-edge h-2 sm:h-4" />
      <p className="mt-4 font-serif text-sm text-muted sm:mt-6 sm:text-base">CagLo {year}</p>
    </footer>
  )
}
