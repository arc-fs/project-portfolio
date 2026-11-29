const year = new Date().getFullYear()

// One quiet closing line. No "back to top" link: the FloatingCoin already links to #top down here.
export default function Footer() {
  return (
    <footer className="border-t border-line">
      <p className="mx-auto max-w-6xl px-6 py-8 text-sm text-muted">
        <span className="font-serif text-base text-ink">
          Cag<span className="text-accent">Lo</span>
        </span>
        <span className="ml-3">{year}</span>
      </p>
    </footer>
  )
}
