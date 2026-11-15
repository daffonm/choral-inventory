import { Roboto, Open_Sans, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/providers/AppProvider";
import { AuthProvider } from "@/providers/AuthProvider";

const roboto = Roboto({
  weight: ["300", "400", "500", "700", "900"],
  subsets: ["latin"],
  variable: "--font-roboto",
  display: "swap",
});

const openSans = Open_Sans({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-open-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "CHORAL.ID - Inventory & Manufacturing OS",
  description: "Tactical gear inventory management, semi-manufacturing work orders, and multi-channel fulfillment platform.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="id"
      className={`${roboto.variable} ${openSans.variable} ${geistMono.variable} h-full dark antialiased`}
      data-theme="dark"
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col font-sans bg-surface-canvas text-text-primary">
        <AppProvider>
          <AuthProvider>
            {children}
          </AuthProvider>
        </AppProvider>
      </body>
    </html>
  );
}
