import "./style.css"
export const metadata = {
  title: "Bir sürpriz",
  robots: { index: false, follow: false },
}
export const viewport = { viewportFit: "cover" }
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body>
        <main className="mx-auto w-full max-w-xl">{children}</main>
      </body>
    </html>
  )
}
