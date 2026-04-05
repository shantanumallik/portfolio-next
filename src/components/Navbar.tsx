"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "Who Am I" },
  { href: "/projects", label: "Work" },
  { href: "/experience", label: "Career" },
  { href: "/beyond", label: "Beyond the Code" },
  { href: "/contact", label: "Get In Touch" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 h-16 flex items-center px-6"
      style={{
        background: "rgba(0,0,0,0.75)",
        backdropFilter: "blur(20px) saturate(180%)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      <div className="flex items-center justify-between w-full max-w-6xl mx-auto">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2 font-display font-semibold text-[#f5f5f7] text-sm tracking-tight">
          <span className="text-[#5e9bff] font-bold text-base">//</span>
          Shantanu Mallik
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-1">
          {links.map((l) => {
            const active = pathname === l.href;
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={`px-3 py-1.5 rounded-md text-sm transition-colors ${
                    active
                      ? "text-[#5e9bff]"
                      : "text-[#a1a1a6] hover:text-[#f5f5f7]"
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-[#a1a1a6] hover:text-white"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div
          className="absolute top-16 left-0 right-0 md:hidden flex flex-col py-4 px-6 gap-3"
          style={{ background: "rgba(0,0,0,0.95)", borderBottom: "1px solid rgba(255,255,255,0.08)" }}
        >
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={`text-sm py-1 ${
                pathname === l.href ? "text-[#5e9bff]" : "text-[#a1a1a6]"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
