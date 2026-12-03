import type { Metadata } from "next";
import { Shell } from "@/components/site";
import "./globals.css";

export const metadata: Metadata = {
  title: "Satyam Tours & Travels | Kashmir & Katra Journeys",
  description: "Plan thoughtful journeys through Kashmir, Katra and the Himalayan region with Satyam Tours & Travels.",
  metadataBase: new URL("https://satyamtoursandtravel.netlify.app"),
  openGraph: {
    title: "Satyam Tours & Travels",
    description: "Journeys that stay with you.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><Shell>{children}</Shell></body></html>;
}
