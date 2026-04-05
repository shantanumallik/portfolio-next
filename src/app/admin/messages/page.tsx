import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import MessageCard from "@/components/MessageCard";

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
          <MessageCard key={m.id} message={m} markRead={markRead} deleteMsg={deleteMsg} />
        ))}
        {messages.length === 0 && (
          <p className="text-sm text-[#a1a1a6]">No messages yet.</p>
        )}
      </div>
    </div>
  );
}
