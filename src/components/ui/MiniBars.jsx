function MiniBars({ tone }) {
  const bars = Array.from({ length: 12 }, (_, index) => index)

  return (
    <div className={`mini-bars mini-bars--${tone}`} aria-hidden="true">
      {bars.map((bar) => (
        <span key={bar} />
      ))}
    </div>
  )
}

export default MiniBars
