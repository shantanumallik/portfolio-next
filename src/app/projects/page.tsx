import { prisma } from "@/lib/prisma";

export const revalidate = 60;
export const metadata = { title: "Work — Shantanu Mallik" };

export default async function ProjectsPage() {
  const projects = await prisma.project.findMany({ orderBy: { order: "asc" } });

  return (
    <>
      <div className="py-24 px-6 border-b" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
        <div className="max-w-4xl mx-auto">
          <p className="text-xs font-semibold tracking-widest text-[#5e9bff] mb-4 uppercase">Work</p>
          <h1 className="font-display font-bold text-5xl md:text-6xl text-[#f5f5f7] leading-tight">
            Things I&apos;ve built.
          </h1>
        </div>
      </div>

      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto grid gap-6">
          {projects.map((p) => {
            const techs = p.techStack.split(",").map((t) => t.trim()).filter(Boolean);
            return (
              <article
                key={p.id}
                className="rounded-xl p-6 border transition-colors hover:border-[#5e9bff]/30"
                style={{ background: "#0a0a0a", borderColor: "rgba(255,255,255,0.08)" }}
              >
                <div className="flex items-start justify-between gap-4 flex-wrap mb-3">
                  <h2 className="font-display font-semibold text-xl text-[#f5f5f7]">{p.title}</h2>
                  <div className="flex gap-3">
                    {p.githubUrl && (
                      <a href={p.githubUrl} target="_blank" rel="noopener noreferrer"
                        className="text-sm text-[#5e9bff] hover:underline">GitHub ↗</a>
                    )}
                    {p.demoUrl && (
                      <a href={p.demoUrl} target="_blank" rel="noopener noreferrer"
                        className="text-sm text-[#5e9bff] hover:underline">Live ↗</a>
                    )}
                  </div>
                </div>
                {p.tagline && <p className="text-[#a1a1a6] text-sm mb-2">{p.tagline}</p>}
                <p className="text-[#a1a1a6] leading-relaxed text-sm mb-4">{p.description}</p>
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
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
