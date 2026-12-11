import "@fontsource-variable/cormorant-garamond/wght.css"
import "@fontsource-variable/cormorant-garamond/wght-italic.css"
import "@fontsource-variable/manrope/wght.css"
import "@fontsource-variable/caveat/wght.css"
import "./style.css"

export const metadata = {
  title: "Bir sürpriz",
  robots: { index: false, follow: false },
}
export const viewport = { viewportFit: "cover", themeColor: "#100B19" }
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body>
        <main>{children}</main>
      </body>
    </html>
  )
}
