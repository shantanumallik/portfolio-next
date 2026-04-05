import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";

export default async function AdminBeyondPage() {
  const cards = await prisma.beyondCard.findMany({ orderBy: { order: "asc" } });

  async function addCard(fd: FormData) {
    "use server";
    await prisma.beyondCard.create({
      data: {
        icon: (fd.get("icon") as string) || "🌍",
        title: fd.get("title") as string,
        description: fd.get("description") as string,
        order: parseInt(fd.get("order") as string) || 0,
      },
    });
    redirect("/admin/beyond");
  }

  async function deleteCard(fd: FormData) {
    "use server";
    await prisma.beyondCard.delete({ where: { id: parseInt(fd.get("id") as string) } });
    redirect("/admin/beyond");
  }

  return (
    <div className="max-w-3xl">
      <h1 className="font-display font-bold text-3xl text-[#f5f5f7] mb-8">Beyond the Code</h1>

      <form action={addCard} className="grid gap-3 mb-10 p-5 rounded-xl border"
        style={{ background: "#0a0a0a", borderColor: "rgba(255,255,255,0.08)" }}>
        <h2 className="font-display font-semibold text-lg text-[#f5f5f7]">Add Card</h2>
        <div className="grid sm:grid-cols-3 gap-3">
          <input name="icon" placeholder="Icon (emoji)" defaultValue="🌍"
            className="rounded-lg px-3 py-2.5 text-sm text-[#f5f5f7] border outline-none focus:border-[#5e9bff]"
            style={{ background: "#111", borderColor: "rgba(255,255,255,0.12)" }} />
          <input name="title" required placeholder="Title"
            className="rounded-lg px-3 py-2.5 text-sm text-[#f5f5f7] border outline-none focus:border-[#5e9bff]"
            style={{ background: "#111", borderColor: "rgba(255,255,255,0.12)" }} />
          <input name="order" type="number" placeholder="Order" defaultValue="0"
            className="rounded-lg px-3 py-2.5 text-sm text-[#f5f5f7] border outline-none focus:border-[#5e9bff]"
            style={{ background: "#111", borderColor: "rgba(255,255,255,0.12)" }} />
        </div>
        <textarea name="description" required rows={3} placeholder="Description"
          className="rounded-lg px-3 py-2.5 text-sm text-[#f5f5f7] border outline-none focus:border-[#5e9bff] resize-none"
          style={{ background: "#111", borderColor: "rgba(255,255,255,0.12)" }} />
        <button type="submit" className="py-2.5 rounded-lg bg-[#5e9bff] text-black text-sm font-medium hover:bg-[#7ab0ff]">
          + Add Card
        </button>
      </form>

      <div className="grid gap-3">
        {cards.map((c) => (
          <div key={c.id} className="flex items-center justify-between gap-4 p-4 rounded-lg border"
            style={{ background: "#0a0a0a", borderColor: "rgba(255,255,255,0.08)" }}>
            <div className="flex items-center gap-3">
              <span className="text-2xl">{c.icon}</span>
              <div>
                <p className="font-medium text-[#f5f5f7]">{c.title}</p>
                <p className="text-xs text-[#a1a1a6] line-clamp-1">{c.description}</p>
              </div>
            </div>
            <form action={deleteCard}>
              <input type="hidden" name="id" value={c.id} />
              <button type="submit" className="text-xs text-red-400 hover:text-red-300">Delete</button>
            </form>
          </div>
        ))}
        {cards.length === 0 && (
          <p className="text-sm text-[#a1a1a6]">No cards yet — the defaults (Hiking, Guitar, Photography, Wandering) will be shown on the public page.</p>
        )}
      </div>
    </div>
  );
}
