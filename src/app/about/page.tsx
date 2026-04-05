import { prisma } from "@/lib/prisma";
import Link from "next/link";

export const revalidate = 60;
export const metadata = { title: "Who Am I — Shantanu Mallik" };

export default async function AboutPage() {
  const about = await prisma.about.findFirst();
  const allSkills = await prisma.skill.findMany({ orderBy: [{ category: "asc" }, { order: "asc" }] });

  // Group skills by category
  const byCategory = allSkills.reduce<Record<string, typeof allSkills>>((acc, s) => {
    (acc[s.category] ??= []).push(s);
    return acc;
  }, {});

  return (
    <>
      {/* Page hero */}
      <div className="py-24 px-6 border-b" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
        <div className="max-w-4xl mx-auto">
          <p className="text-xs font-semibold tracking-widest text-[#5e9bff] mb-4 uppercase">Who Am I</p>
          <h1 className="font-display font-bold text-5xl md:text-6xl text-[#f5f5f7] leading-tight mb-6">
            Engineer by training.<br />Builder by nature.
          </h1>
          {about?.bio && (
            <p className="text-[#a1a1a6] text-lg leading-relaxed max-w-2xl">{about.bio}</p>
          )}
        </div>
      </div>

      {/* Skills */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <p className="text-xs font-semibold tracking-widest text-[#5e9bff] mb-2 uppercase">Skills</p>
          <h2 className="font-display font-bold text-3xl text-[#f5f5f7] mb-12">What I work with.</h2>

          <div className="grid gap-10">
            {Object.entries(byCategory).map(([cat, skills]) => (
              <div key={cat}>
                <h3 className="text-sm font-semibold uppercase tracking-widest text-[#a1a1a6] mb-4">{cat}</h3>
                <div className="flex flex-wrap gap-2">
                  {skills.map((s) => (
                    <span
                      key={s.id}
                      className="px-3 py-1.5 rounded-md text-sm text-[#f5f5f7] border"
                      style={{ background: "rgba(255,255,255,0.04)", borderColor: "rgba(255,255,255,0.08)" }}
                    >
                      {s.name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Links */}
      {(about?.linkedinUrl || about?.githubUrl || about?.resumeUrl) && (
        <section className="pb-20 px-6">
          <div className="max-w-4xl mx-auto flex gap-4 flex-wrap">
            {about?.linkedinUrl && (
              <a href={about.linkedinUrl} target="_blank" rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-full text-sm border text-[#f5f5f7] hover:bg-white/5 transition-colors"
                style={{ borderColor: "rgba(255,255,255,0.16)" }}>
                LinkedIn ↗
              </a>
            )}
            {about?.githubUrl && (
              <a href={about.githubUrl} target="_blank" rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-full text-sm border text-[#f5f5f7] hover:bg-white/5 transition-colors"
                style={{ borderColor: "rgba(255,255,255,0.16)" }}>
                GitHub ↗
              </a>
            )}
            {about?.resumeUrl && (
              <a href={about.resumeUrl} target="_blank" rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-full text-sm bg-[#5e9bff] text-black hover:bg-[#7ab0ff] transition-colors">
                Download Résumé
              </a>
            )}
          </div>
        </section>
      )}
    </>
  );
}
