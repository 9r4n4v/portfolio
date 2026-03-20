"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Linkedin } from "lucide-react";

export default function Navbar() {

  const pathname = usePathname();

  const isHome = pathname === "/";

  return (
    <nav className="fixed top-0 w-full flex justify-between items-center px-10 py-5 bg-black text-white z-50 border-b border-white/10">

      {/* LEFT SIDE */}
      <div className="text-sm md:text-base font-medium opacity-80">
        Michigan State University · Computer Science · F1 STEM CPT & OPT (eligible for full-time internships)  
      </div>

      {/* RIGHT SIDE */}
      <div className="flex items-center gap-6 text-sm">

        {/* CONDITIONAL LINKS */}
        {isHome ? (
          <>
            <Link href="/projects" className="hover:opacity-70 transition">
              Projects
            </Link>
            <Link href="/resume" className="hover:opacity-70 transition">
              Resume
            </Link>
          </>
        ) : (
          <>
            <Link href="/" className="hover:opacity-70 transition">
              Home
            </Link>
            <Link href="/projects" className="hover:opacity-70 transition">
              Projects
            </Link>
            <Link href="/resume" className="hover:opacity-70 transition">
              Resume
            </Link>
          </>
        )}

        {/* LINKEDIN ICON */}
        <a
          href="https://www.linkedin.com/in/talwarpr/"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:scale-110 transition"
        >
          <Linkedin size={20} />
        </a>

      </div>
    </nav>
  );
}