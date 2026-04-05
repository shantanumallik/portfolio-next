import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";

export default async function AdminSkillsPage() {
  const skills = await prisma.skill.findMany({ orderBy: [{ category: "asc" }, { order: "asc" }] });

  async function addSkill(fd: FormData) {
    "use server";
    await prisma.skill.create({
      data: {
        name: fd.get("name") as string,
        category: fd.get("category") as string,
        proficiency: parseInt(fd.get("proficiency") as string) || 90,
        order: parseInt(fd.get("order") as string) || 0,
      },
    });
    redirect("/admin/skills");
  }

  async function deleteSkill(fd: FormData) {
    "use server";
    await prisma.skill.delete({ where: { id: parseInt(fd.get("id") as string) } });
    redirect("/admin/skills");
  }

  return (
    <div className="max-w-3xl">
      <h1 className="font-display font-bold text-3xl text-[#f5f5f7] mb-8">Skills</h1>

      {/* Add form */}
      <form action={addSkill} className="grid sm:grid-cols-4 gap-3 mb-10 p-5 rounded-xl border"
        style={{ background: "#0a0a0a", borderColor: "rgba(255,255,255,0.08)" }}>
        <input name="name" required placeholder="Skill name"
          className="rounded-lg px-3 py-2.5 text-sm text-[#f5f5f7] border outline-none focus:border-[#5e9bff] col-span-2"
          style={{ background: "#111", borderColor: "rgba(255,255,255,0.12)" }} />
        <input name="category" required placeholder="Category (e.g. language)"
          className="rounded-lg px-3 py-2.5 text-sm text-[#f5f5f7] border outline-none focus:border-[#5e9bff]"
          style={{ background: "#111", borderColor: "rgba(255,255,255,0.12)" }} />
        <input name="order" type="number" placeholder="Order" defaultValue="0"
          className="rounded-lg px-3 py-2.5 text-sm text-[#f5f5f7] border outline-none focus:border-[#5e9bff]"
          style={{ background: "#111", borderColor: "rgba(255,255,255,0.12)" }} />
        <button type="submit" className="sm:col-span-4 py-2.5 rounded-lg bg-[#5e9bff] text-black text-sm font-medium hover:bg-[#7ab0ff] transition-colors">
          + Add Skill
        </button>
      </form>

      {/* List */}
      <div className="grid gap-2">
        {skills.map((s) => (
          <div key={s.id} className="flex items-center justify-between gap-4 px-4 py-3 rounded-lg border"
            style={{ background: "#0a0a0a", borderColor: "rgba(255,255,255,0.08)" }}>
            <div>
              <span className="text-sm text-[#f5f5f7]">{s.name}</span>
              <span className="ml-2 text-xs text-[#a1a1a6] px-2 py-0.5 rounded" style={{ background: "rgba(255,255,255,0.06)" }}>{s.category}</span>
            </div>
            <form action={deleteSkill}>
              <input type="hidden" name="id" value={s.id} />
              <button type="submit" className="text-xs text-red-400 hover:text-red-300 transition-colors">Delete</button>
            </form>
          </div>
        ))}
      </div>
    </div>
  );
}
