import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";

export default async function AdminMessagesPage() {
  const messages = await prisma.contactMessage.findMany({
    orderBy: { receivedAt: "desc" },
  });

  async function markRead(fd: FormData) {
    "use server";
    await prisma.contactMessage.update({
      where: { id: parseInt(fd.get("id") as string) },
      data: { isRead: true },
    });
    redirect("/admin/messages");
  }

  async function deleteMsg(fd: FormData) {
    "use server";
    await prisma.contactMessage.delete({ where: { id: parseInt(fd.get("id") as string) } });
    redirect("/admin/messages");
  }

  return (
    <div className="max-w-3xl">
      <h1 className="font-display font-bold text-3xl text-[#f5f5f7] mb-2">Messages</h1>
      <p className="text-[#a1a1a6] text-sm mb-8">{messages.filter((m) => !m.isRead).length} unread</p>

      <div className="grid gap-4">
        {messages.map((m) => (
          <div key={m.id}
            className={`p-5 rounded-xl border ${!m.isRead ? "border-[#5e9bff]/30" : ""}`}
            style={{ background: m.isRead ? "#0a0a0a" : "rgba(94,155,255,0.04)", borderColor: m.isRead ? "rgba(255,255,255,0.08)" : undefined }}>
            <div className="flex items-start justify-between gap-4 flex-wrap mb-3">
              <div>
                <p className="font-medium text-[#f5f5f7]">{m.name} {!m.isRead && <span className="ml-2 text-xs bg-[#5e9bff] text-black px-2 py-0.5 rounded-full">new</span>}</p>
                <a href={`mailto:${m.email}`} className="text-sm text-[#5e9bff] hover:underline">{m.email}</a>
                {m.subject && <p className="text-xs text-[#a1a1a6] mt-0.5">{m.subject}</p>}
              </div>
              <p className="text-xs text-[#a1a1a6]">{new Date(m.receivedAt).toLocaleDateString()}</p>
            </div>
            <p className="text-sm text-[#a1a1a6] leading-relaxed whitespace-pre-wrap">{m.message}</p>
            <div className="flex gap-3 mt-4">
              {!m.isRead && (
                <form action={markRead}>
                  <input type="hidden" name="id" value={m.id} />
                  <button type="submit" className="text-xs text-[#5e9bff] hover:underline">Mark as read</button>
                </form>
              )}
              <form action={deleteMsg}>
                <input type="hidden" name="id" value={m.id} />
                <button type="submit" className="text-xs text-red-400 hover:text-red-300">Delete</button>
              </form>
            </div>
          </div>
        ))}
        {messages.length === 0 && (
          <p className="text-sm text-[#a1a1a6]">No messages yet.</p>
        )}
      </div>
    </div>
  );
}
