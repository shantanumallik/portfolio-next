"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";

const links = [
  { href: "/admin", label: "Dashboard", icon: "▦" },
  { href: "/admin/about", label: "About", icon: "◉" },
  { href: "/admin/skills", label: "Skills", icon: "◈" },
  { href: "/admin/projects", label: "Projects", icon: "◇" },
  { href: "/admin/experience", label: "Experience", icon: "◎" },
  { href: "/admin/beyond", label: "Beyond the Code", icon: "◬" },
  { href: "/admin/messages", label: "Messages", icon: "◻" },
];

export default function AdminNav() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex flex-col fixed left-0 top-0 bottom-0 w-56 border-r py-6 px-4 gap-1"
      style={{ background: "#0a0a0a", borderColor: "rgba(255,255,255,0.08)" }}>
      <div className="px-2 mb-6">
        <span className="font-display font-bold text-[#5e9bff]">⚙ Admin</span>
      </div>
      {links.map((l) => {
        const active = pathname === l.href || (l.href !== "/admin" && pathname.startsWith(l.href));
        return (
          <Link key={l.href} href={l.href}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
              active ? "bg-[#5e9bff]/10 text-[#5e9bff]" : "text-[#a1a1a6] hover:text-[#f5f5f7] hover:bg-white/5"
            }`}>
            <span>{l.icon}</span> {l.label}
          </Link>
        );
      })}
      <div className="mt-auto flex flex-col gap-1">
        <a href="/" target="_blank" className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-[#a1a1a6] hover:text-[#f5f5f7] hover:bg-white/5 transition-colors">
          ↗ View Site
        </a>
        <button onClick={() => signOut({ callbackUrl: "/admin/login" })}
          className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-red-400 hover:bg-red-900/10 transition-colors">
          ⏻ Sign Out
        </button>
      </div>
    </aside>
  );
}
