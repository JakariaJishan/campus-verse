import { Providers } from "@/components/providers"
import { Toaster } from "@/components/ui/toaster"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "CampusVerse - Inter-College Event & Competition Hub",
  description: "Connect, compete, and collaborate with students from colleges worldwide. Join events, showcase talent, and build your network.",
  keywords: ["college", "events", "competitions", "students", "clubs", "networking"],
  authors: [{ name: "CampusVerse Team" }],
  openGraph: {
    title: "CampusVerse - Inter-College Event & Competition Hub",
    description: "Connect, compete, and collaborate with students from colleges worldwide.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "CampusVerse - Inter-College Event & Competition Hub",
    description: "Connect, compete, and collaborate with students from colleges worldwide.",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          {children}
          <Toaster />
        </Providers>
      </body>
    </html>
  )
}
