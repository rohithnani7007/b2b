"use client";

import "./globals.css";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "@studio-freight/lenis";
import Navbar from "../components/navbar";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      lerp: 0.05,
      smoothWheel: true,
      wheelMultiplier: 1,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  // hide navbar on admin pages
  const isAdminRoute = pathname.startsWith("/admin");

  return (
    <html lang="en" className="scroll-smooth">
      <body
        className="
          bg-white
          text-[#0b2545]
          font-inter
          antialiased
          overflow-x-hidden
        "
      >
        {/* Navbar unchanged */}
        {!isAdminRoute && <Navbar />}

        {/* Main content */}
        <main
          className={`
            relative
            min-h-screen
            ${!isAdminRoute ? "pt-20" : ""}
          `}
        >
          {children}
        </main>
      </body>
    </html>
  );
}
