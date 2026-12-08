import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";
import Nav from "@/components/nav";
import Footer from "@/components/footer";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "All Star Kids Academy | Childcare and Georgia Pre-K in Decatur, GA",
  description:
    "Childcare and Georgia Pre-K for ages 12 weeks to 12 years at 4518 Covington Hwy, Decatur. Open Monday to Friday, 6:00 AM to 6:30 PM.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${archivo.variable}`}>
      <body>
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
