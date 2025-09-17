import "./globals.css";
import { Inter } from "next/font/google";
import sukuna from "./public/sukuna.jpg";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "JJK",
  description: "Sistem Layanan Publik Mobile Responsive",
  icons: { icon: sukuna.src },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href={sukuna.src} />
      </head>
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}
