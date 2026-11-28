import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/lib/provider/StoreProvider";
import { Toaster } from "sonner";
import AuthProvider from "../hooks/authProvider";
import { AppInitializer } from "../hooks/app-setting";
import { TranslationProvider } from "../contexts/TranslationContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
});

export const metadata = {
  title: "Vigyan Academy — Academic & Competitive Excellence",
  description: "Premier educational institution for Foundation, Boards, NEET, and JEE.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} antialiased`}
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
