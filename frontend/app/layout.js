import { Plus_Jakarta_Sans, Inter, Geist_Mono } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/lib/provider/StoreProvider";
import { Toaster } from "sonner";
import AuthProvider from "../hooks/authProvider";
import { AppInitializer } from "../hooks/app-setting";
import { TranslationProvider } from "../contexts/TranslationContext";
import { brandName } from "./contants";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: `${brandName} — Career-Ready Cohort Programs & Mentorship`,
  description:
    "Industry-led live cohorts, hands-on labs, and degree & career acceleration programs.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${plusJakarta.variable} ${geistMono.variable} font-sans antialiased`}
      >
        <StoreProvider>
          <AppInitializer>
            <AuthProvider><TranslationProvider>{children}</TranslationProvider></AuthProvider>
          </AppInitializer>
          <Toaster />
        </StoreProvider>
      </body>
    </html>
  );
}
