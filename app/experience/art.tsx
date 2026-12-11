import type { CSSProperties } from "react"

export function Stars() {
  return (
    <div className="starfield" aria-hidden="true">
      {Array.from({ length: 28 }, (_, i) => (
        <i
          className={i % 7 === 0 ? "star star--bright" : "star"}
          key={i}
          style={
            {
              "--x": `${(i * 37 + 9) % 100}%`,
              "--y": `${(i * 23 + 6) % 95}%`,
              "--delay": `${(i % 5) * -0.37}s`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  )
}

export function Moon({ small = false }: { small?: boolean }) {
  return (
    <div
      className={`moonplate${small ? " moonplate--small" : ""}`}
      aria-hidden="true"
    >
      <div className="moonplate__orbit" />
      <div className="moonplate__cross" />
      <div className="moonplate__disk" />
      <i className="moonplate__spark moonplate__spark--high">✦</i>
      <i className="moonplate__spark moonplate__spark--low">✧</i>
      <i className="moonplate__spark moonplate__spark--outer">✦</i>
    </div>
  )
}

export function Flourish() {
  return (
    <span className="flourish" aria-hidden="true">
      <span>✦</span>
    </span>
  )
}

export function Celebration({ final = false }: { final?: boolean }) {
  return (
    <div
      className={`celebration${final ? " celebration--final" : ""}`}
      aria-hidden="true"
    >
      {final && (
        <>
          <div className="firework firework--one" />
          <div className="firework firework--two" />
        </>
      )}
      {Array.from({ length: final ? 30 : 24 }, (_, i) => {
        const angle = (i * 137.5 * Math.PI) / 180
        const distance = 52 + ((i * 17) % 120)
        return (
          <i
            key={i}
            className={i % 3 === 0 ? "petal" : "confetti"}
            style={
              {
                "--dx": `${Math.cos(angle) * distance * (final ? 1 : 1.9)}px`,
                "--dy": `${Math.sin(angle) * distance - 60}px`,
                "--rotation": `${i * 47}deg`,
                "--delay": `${(i % 7) * 0.035 + (final ? 0.17 : 0.24)}s`,
                "--burst-x": i % 2 === 0 ? "8%" : "92%",
              } as CSSProperties
            }
          />
        )
      })}
    </div>
  )
}
