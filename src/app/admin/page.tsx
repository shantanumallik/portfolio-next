import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function AdminDashboard() {
  const [about, skills, projects, experience, cards, messages] = await Promise.all([
    prisma.about.count(),
    prisma.skill.count(),
    prisma.project.count(),
    prisma.experience.count(),
    prisma.beyondCard.count(),
    prisma.contactMessage.count(),
  ]);
  const unread = await prisma.contactMessage.count({ where: { isRead: false } });

  const stats = [
    { label: "Skills", count: skills, href: "/admin/skills" },
    { label: "Projects", count: projects, href: "/admin/projects" },
    { label: "Experience", count: experience, href: "/admin/experience" },
    { label: "Beyond Cards", count: cards, href: "/admin/beyond" },
    { label: "Messages", count: messages, href: "/admin/messages", badge: unread },
  ];

  return (
    <div>
      <h1 className="font-display font-bold text-3xl text-[#f5f5f7] mb-8">Dashboard</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
        {stats.map((s) => (
          <Link key={s.label} href={s.href}
            className="rounded-xl p-5 border hover:border-[#5e9bff]/40 transition-colors"
            style={{ background: "#111", borderColor: "rgba(255,255,255,0.08)" }}>
            <div className="flex items-center justify-between mb-1">
              <p className="text-sm text-[#a1a1a6]">{s.label}</p>
              {s.badge ? (
                <span className="text-xs bg-[#5e9bff] text-black px-2 py-0.5 rounded-full font-semibold">{s.badge} new</span>
              ) : null}
            </div>
            <p className="font-display font-bold text-4xl text-[#f5f5f7]">{s.count}</p>
          </Link>
        ))}
      </div>
      <div className="flex flex-wrap gap-3">
        {stats.map((s) => (
          <Link key={s.label} href={s.href}
            className="px-4 py-2 rounded-lg text-sm border text-[#f5f5f7] hover:bg-white/5 transition-colors"
            style={{ borderColor: "rgba(255,255,255,0.12)" }}>
            Manage {s.label}
          </Link>
        ))}
        <Link href="/admin/about"
          className="px-4 py-2 rounded-lg text-sm bg-[#5e9bff] text-black hover:bg-[#7ab0ff] transition-colors">
          Edit About / Hero
        </Link>
      </div>
    </div>
  );
}
