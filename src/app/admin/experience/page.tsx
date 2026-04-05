import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";

export default async function AdminExperiencePage() {
  const experiences = await prisma.experience.findMany({ orderBy: { order: "asc" } });

  async function addExp(fd: FormData) {
    "use server";
    await prisma.experience.create({
      data: {
        company: fd.get("company") as string,
        role: fd.get("role") as string,
        startDate: fd.get("startDate") as string,
        endDate: (fd.get("endDate") as string) || "Present",
        description: fd.get("description") as string,
        technologies: (fd.get("technologies") as string) || "",
        order: parseInt(fd.get("order") as string) || 0,
      },
    });
    redirect("/admin/experience");
  }

  async function deleteExp(fd: FormData) {
    "use server";
    await prisma.experience.delete({ where: { id: parseInt(fd.get("id") as string) } });
    redirect("/admin/experience");
  }

  return (
    <div className="max-w-3xl">
      <h1 className="font-display font-bold text-3xl text-[#f5f5f7] mb-8">Experience</h1>

      <form action={addExp} className="grid gap-3 mb-10 p-5 rounded-xl border"
        style={{ background: "#0a0a0a", borderColor: "rgba(255,255,255,0.08)" }}>
        <h2 className="font-display font-semibold text-lg text-[#f5f5f7]">Add Experience</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {[
            { name: "company", placeholder: "Company", required: true },
            { name: "role", placeholder: "Role / Title", required: true },
            { name: "startDate", placeholder: "Start (e.g. Jan 2024)", required: true },
            { name: "endDate", placeholder: "End (or 'Present')" },
            { name: "technologies", placeholder: "Technologies (comma-separated)" },
          ].map((f) => (
            <input key={f.name} name={f.name} required={f.required} placeholder={f.placeholder}
              className="rounded-lg px-3 py-2.5 text-sm text-[#f5f5f7] border outline-none focus:border-[#5e9bff]"
              style={{ background: "#111", borderColor: "rgba(255,255,255,0.12)" }} />
          ))}
        </div>
        <textarea name="description" required rows={4} placeholder="Description"
          className="rounded-lg px-3 py-2.5 text-sm text-[#f5f5f7] border outline-none focus:border-[#5e9bff] resize-none"
          style={{ background: "#111", borderColor: "rgba(255,255,255,0.12)" }} />
        <button type="submit" className="py-2.5 rounded-lg bg-[#5e9bff] text-black text-sm font-medium hover:bg-[#7ab0ff]">
          + Add Experience
        </button>
      </form>

      <div className="grid gap-3">
        {experiences.map((e) => (
          <div key={e.id} className="p-4 rounded-lg border" style={{ background: "#0a0a0a", borderColor: "rgba(255,255,255,0.08)" }}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-medium text-[#f5f5f7]">{e.role}</p>
                <p className="text-sm text-[#5e9bff]">{e.company}</p>
                <p className="text-xs text-[#a1a1a6]">{e.startDate} — {e.endDate}</p>
              </div>
              <form action={deleteExp}>
                <input type="hidden" name="id" value={e.id} />
                <button type="submit" className="text-xs text-red-400 hover:text-red-300">Delete</button>
              </form>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
