"use client";
import { useState } from "react";

interface Message {
  id: number;
  name: string;
  email: string;
  subject: string;
  message: string;
  receivedAt: Date;
  isRead: boolean;
}

interface MessageCardProps {
  message: Message;
  markRead: (fd: FormData) => Promise<void>;
  deleteMsg: (fd: FormData) => Promise<void>;
}

export default function MessageCard({ message: m, markRead, deleteMsg }: MessageCardProps) {
  const [expanded, setExpanded] = useState(false);
  const isLong = m.message.length > 180;
  const preview = isLong ? m.message.slice(0, 180).trimEnd() + "…" : m.message;

  return (
    <div
      className={`p-5 rounded-xl border ${!m.isRead ? "border-[#5e9bff]/30" : ""}`}
      style={{
        background: m.isRead ? "#0a0a0a" : "rgba(94,155,255,0.04)",
        borderColor: m.isRead ? "rgba(255,255,255,0.08)" : undefined,
      }}
    >
      <div className="flex items-start justify-between gap-4 flex-wrap mb-3">
        <div>
          <p className="font-medium text-[#f5f5f7]">
            {m.name}{" "}
            {!m.isRead && (
              <span className="ml-2 text-xs bg-[#5e9bff] text-black px-2 py-0.5 rounded-full">new</span>
            )}
          </p>
          <a href={`mailto:${m.email}`} className="text-sm text-[#5e9bff] hover:underline">
            {m.email}
          </a>
          {m.subject && <p className="text-xs text-[#a1a1a6] mt-0.5">{m.subject}</p>}
        </div>
        <p className="text-xs text-[#a1a1a6]">{new Date(m.receivedAt).toLocaleDateString()}</p>
      </div>

      <p className="text-sm text-[#a1a1a6] leading-relaxed whitespace-pre-wrap">
        {expanded ? m.message : preview}
      </p>

      {isLong && (
        <button
          onClick={() => setExpanded((v) => !v)}
          className="text-xs text-[#5e9bff] hover:underline mt-2 block"
        >
          {expanded ? "Show less ↑" : "Read more ↓"}
        </button>
      )}

      <div className="flex gap-3 mt-4">
        {!m.isRead && (
          <form action={markRead}>
            <input type="hidden" name="id" value={m.id} />
            <button type="submit" className="text-xs text-[#5e9bff] hover:underline">
              Mark as read
            </button>
          </form>
        )}
        <form action={deleteMsg}>
          <input type="hidden" name="id" value={m.id} />
          <button type="submit" className="text-xs text-red-400 hover:text-red-300">
            Delete
          </button>
        </form>
      </div>
    </div>
  );
}
