import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";

export default async function AdminProjectsPage() {
  const projects = await prisma.project.findMany({ orderBy: { order: "asc" } });

  async function addProject(fd: FormData) {
    "use server";
    await prisma.project.create({
      data: {
        title: fd.get("title") as string,
        tagline: (fd.get("tagline") as string) || "",
        description: fd.get("description") as string,
        techStack: (fd.get("techStack") as string) || "",
        githubUrl: (fd.get("githubUrl") as string) || "",
        demoUrl: (fd.get("demoUrl") as string) || "",
        order: parseInt(fd.get("order") as string) || 0,
      },
    });
    redirect("/admin/projects");
  }

  async function deleteProject(fd: FormData) {
    "use server";
    await prisma.project.delete({ where: { id: parseInt(fd.get("id") as string) } });
    redirect("/admin/projects");
  }

  return (
    <div className="max-w-3xl">
      <h1 className="font-display font-bold text-3xl text-[#f5f5f7] mb-8">Projects</h1>

      <form action={addProject} className="grid gap-3 mb-10 p-5 rounded-xl border"
        style={{ background: "#0a0a0a", borderColor: "rgba(255,255,255,0.08)" }}>
        <h2 className="font-display font-semibold text-lg text-[#f5f5f7]">Add Project</h2>
        {[
          { name: "title", placeholder: "Title", required: true },
          { name: "tagline", placeholder: "Tagline (short description)" },
          { name: "techStack", placeholder: "Tech stack (comma-separated)" },
          { name: "githubUrl", placeholder: "GitHub URL" },
          { name: "demoUrl", placeholder: "Demo URL" },
        ].map((f) => (
          <input key={f.name} name={f.name} required={f.required} placeholder={f.placeholder}
            className="rounded-lg px-3 py-2.5 text-sm text-[#f5f5f7] border outline-none focus:border-[#5e9bff]"
            style={{ background: "#111", borderColor: "rgba(255,255,255,0.12)" }} />
        ))}
        <textarea name="description" required rows={3} placeholder="Description"
          className="rounded-lg px-3 py-2.5 text-sm text-[#f5f5f7] border outline-none focus:border-[#5e9bff] resize-none"
          style={{ background: "#111", borderColor: "rgba(255,255,255,0.12)" }} />
        <button type="submit" className="py-2.5 rounded-lg bg-[#5e9bff] text-black text-sm font-medium hover:bg-[#7ab0ff]">
          + Add Project
        </button>
      </form>

      <div className="grid gap-3">
        {projects.map((p) => (
          <div key={p.id} className="p-4 rounded-lg border" style={{ background: "#0a0a0a", borderColor: "rgba(255,255,255,0.08)" }}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-medium text-[#f5f5f7]">{p.title}</p>
                {p.tagline && <p className="text-sm text-[#a1a1a6]">{p.tagline}</p>}
              </div>
              <form action={deleteProject}>
                <input type="hidden" name="id" value={p.id} />
                <button type="submit" className="text-xs text-red-400 hover:text-red-300">Delete</button>
              </form>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
