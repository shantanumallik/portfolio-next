import { prisma } from "@/lib/prisma";

export const revalidate = 60;
export const metadata = { title: "Career — Shantanu Mallik" };

export default async function ExperiencePage() {
  const experience = await prisma.experience.findMany({ orderBy: { order: "asc" } });

  return (
    <>
      <div className="py-24 px-6 border-b" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
        <div className="max-w-4xl mx-auto">
          <p className="text-xs font-semibold tracking-widest text-[#5e9bff] mb-4 uppercase">Career</p>
          <h1 className="font-display font-bold text-5xl md:text-6xl text-[#f5f5f7] leading-tight">
            Where I&apos;ve worked.
          </h1>
        </div>
      </div>

      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto relative">
          {/* Timeline line */}
          <div className="absolute left-4 top-0 bottom-0 w-px bg-white/10 hidden md:block" />

          <div className="grid gap-10">
            {experience.map((e) => {
              const techs = e.technologies.split(",").map((t) => t.trim()).filter(Boolean);
              return (
                <div key={e.id} className="md:pl-12 relative">
                  {/* dot */}
                  <div className="hidden md:block absolute left-0 top-1.5 w-8 h-8 rounded-full border-2 border-[#5e9bff] bg-black" />
                  <div className="flex items-start gap-4 flex-wrap justify-between mb-1">
                    <div>
                      <h2 className="font-display font-semibold text-xl text-[#f5f5f7]">{e.role}</h2>
                      <p className="text-[#5e9bff] text-sm font-medium">{e.company}</p>
                    </div>
                    <span className="text-xs text-[#a1a1a6] bg-white/5 px-3 py-1 rounded-full border"
                      style={{ borderColor: "rgba(255,255,255,0.08)" }}>
                      {e.startDate} — {e.endDate}
                    </span>
                  </div>
                  <p className="text-[#a1a1a6] leading-relaxed text-sm mt-3 mb-4">{e.description}</p>
                  {techs.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {techs.map((t) => (
                        <span key={t} className="px-2 py-0.5 rounded text-xs text-[#5e9bff]"
                          style={{ background: "rgba(94,155,255,0.12)" }}>
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
