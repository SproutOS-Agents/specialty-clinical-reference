import type { ReactNode } from "react"
import "./globals.css"

export const metadata = { title: "Specialty Clinical Reference", description: "Vargo Anesthesia Mega App — drug dosing, protocols and reference for anaesthesia practice." }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
