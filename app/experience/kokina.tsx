import { Moon } from "./art"
import "./kokina.css"

export function Kokina() {
  return (
    <div className="kokina" data-scene-art>
      <div className="kokina__moon">
        <Moon small />
      </div>
      <div className="kokina__plant">
        {/* eslint-disable-next-line @next/next/no-img-element -- yalnızca finalde yüklenen yerel, işlenmiş WebP */}
        <img
          src="/art/kokina.webp"
          width={560}
          height={708}
          alt="Kırmızı meyveli kokina dalı"
        />
        <span className="kokina__spark kokina__spark--top" aria-hidden="true" />
        <span
          className="kokina__spark kokina__spark--left"
          aria-hidden="true"
        />
        <span
          className="kokina__spark kokina__spark--right"
          aria-hidden="true"
        />
      </div>
    </div>
  )
}
