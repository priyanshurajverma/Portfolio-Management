import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ChatWidget } from "@/components/chat-widget";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Priyanshu Raj — Full Stack Software Engineer",
  description:
    "Full Stack Software Engineer building scalable web platforms, APIs, and intelligent systems with Next.js, TypeScript, Python (FastAPI), and SQL.",
  openGraph: {
    title: "Priyanshu Raj — Full Stack Software Engineer",
    description:
      "Portfolio of Priyanshu Raj featuring live production web apps, systems architecture, and technical insights.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen flex flex-col bg-background text-foreground font-sans antialiased overflow-x-clip">
        {/* Clean Architectural Background */}
        <div className="fixed inset-0 -z-10 pointer-events-none">
          <div className="absolute inset-0 bg-[#f8fafc]" />
          <div className="absolute inset-0 bg-grid-pattern opacity-80 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
          <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[560px] w-[900px] rounded-full bg-[radial-gradient(circle,rgba(26,115,232,0.09)_0%,rgba(66,133,244,0.03)_45%,transparent_70%)]" />
          <div className="absolute top-[40%] -right-48 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(15,157,88,0.06)_0%,transparent_70%)]" />
          <div className="absolute -bottom-32 -left-32 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.05)_0%,transparent_70%)]" />
        </div>

        <Navbar />
        <main className="flex-1 pt-24 md:pt-28 px-4 sm:px-6 w-full max-w-7xl mx-auto">
          {children}
        </main>
        <Footer />
        <ChatWidget />
      </body>
    </html>
  );
}
