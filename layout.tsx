import type { Metadata } from "next";
import "./globals.css";
import { SoundProvider } from "@/components/SoundSystem";

export const metadata: Metadata = {
  title: "AI Travel Universe — Futuristic Warp & Teleportation Gateway",
  description: "Experience the next generation of space and orbital travel with AI-powered itineraries, deep radar tracking, and real-time cosmic travel intelligence.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased dark">
      <body className="min-h-full flex flex-col bg-[#020205] text-[#f8fafc] overflow-x-hidden selection:bg-cyber-blue selection:text-black">
        <SoundProvider>
          {children}
        </SoundProvider>
      </body>
    </html>
  );
}
