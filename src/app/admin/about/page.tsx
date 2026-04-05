import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";

export default async function AdminAboutPage() {
  const about = await prisma.about.findFirst();

  async function saveAbout(fd: FormData) {
    "use server";
    const data = {
      heroRole: fd.get("heroRole") as string,
      heroTagline: fd.get("heroTagline") as string,
      heroSubtitle: fd.get("heroSubtitle") as string,
      bio: fd.get("bio") as string,
      location: fd.get("location") as string,
      email: fd.get("email") as string,
      linkedinUrl: fd.get("linkedinUrl") as string,
      githubUrl: fd.get("githubUrl") as string,
      resumeUrl: fd.get("resumeUrl") as string,
    };
    if (about) {
      await prisma.about.update({ where: { id: about.id }, data });
    } else {
      await prisma.about.create({ data });
    }
    redirect("/admin/about");
  }

  return (
    <div className="max-w-2xl">
      <h1 className="font-display font-bold text-3xl text-[#f5f5f7] mb-8">About / Hero</h1>
      <form action={saveAbout} className="grid gap-5">
        {[
          { name: "heroRole", label: "Hero Role Line", defaultValue: about?.heroRole, placeholder: "Software Systems Engineer & PV Engineer." },
          { name: "heroTagline", label: "Hero Tagline (subtitle)", defaultValue: about?.heroTagline, placeholder: "I build systems that..." },
          { name: "heroSubtitle", label: "Hero Subtitle (small)", defaultValue: about?.heroSubtitle, placeholder: "SVT/PV Engineer at Ciena" },
        ].map((f) => (
          <div key={f.name} className="grid gap-1.5">
            <label className="text-sm text-[#a1a1a6]">{f.label}</label>
            <input name={f.name} defaultValue={f.defaultValue ?? ""} placeholder={f.placeholder}
              className="w-full rounded-lg px-4 py-3 text-sm text-[#f5f5f7] border outline-none focus:border-[#5e9bff]"
              style={{ background: "#0a0a0a", borderColor: "rgba(255,255,255,0.12)" }} />
          </div>
        ))}
        <div className="grid gap-1.5">
          <label className="text-sm text-[#a1a1a6]">Bio</label>
          <textarea name="bio" rows={5} defaultValue={about?.bio ?? ""}
            className="w-full rounded-lg px-4 py-3 text-sm text-[#f5f5f7] border outline-none focus:border-[#5e9bff] resize-none"
            style={{ background: "#0a0a0a", borderColor: "rgba(255,255,255,0.12)" }} />
        </div>
        {[
          { name: "email", label: "Email", defaultValue: about?.email },
          { name: "location", label: "Location", defaultValue: about?.location },
          { name: "linkedinUrl", label: "LinkedIn URL", defaultValue: about?.linkedinUrl },
          { name: "githubUrl", label: "GitHub URL", defaultValue: about?.githubUrl },
          { name: "resumeUrl", label: "Resume URL", defaultValue: about?.resumeUrl },
        ].map((f) => (
          <div key={f.name} className="grid gap-1.5">
            <label className="text-sm text-[#a1a1a6]">{f.label}</label>
            <input name={f.name} defaultValue={f.defaultValue ?? ""}
              className="w-full rounded-lg px-4 py-3 text-sm text-[#f5f5f7] border outline-none focus:border-[#5e9bff]"
              style={{ background: "#0a0a0a", borderColor: "rgba(255,255,255,0.12)" }} />
          </div>
        ))}
        <button type="submit"
          className="w-full py-3 rounded-full bg-[#5e9bff] text-black font-medium text-sm hover:bg-[#7ab0ff] transition-colors">
          Save Changes
        </button>
      </form>
    </div>
  );
}
