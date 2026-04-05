"use client";
import { useState, useEffect, FormEvent } from "react";

function generateCaptcha() {
  const a = Math.floor(Math.random() * 8) + 2;
  const b = Math.floor(Math.random() * 8) + 1;
  return { a, b, answer: a + b, question: `${a} + ${b}` };
}

export default function ContactPage() {
  const [captcha, setCaptcha] = useState({ a: 3, b: 7, answer: 10, question: "3 + 7" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [formStart] = useState(() => Date.now());

  useEffect(() => { setCaptcha(generateCaptcha()); }, []);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    const fd = new FormData(e.currentTarget);
    const captchaVal = parseInt(fd.get("captcha_answer") as string, 10);

    if (captchaVal !== captcha.answer) {
      setErrorMsg("Captcha answer is incorrect. Please try again.");
      setCaptcha(generateCaptcha());
      setStatus("error");
      return;
    }

    const elapsed = (Date.now() - formStart) / 1000;
    if (elapsed < 3) {
      setStatus("sent"); // silent reject for bots
      return;
    }

    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: fd.get("name"),
        email: fd.get("email"),
        subject: fd.get("subject"),
        message: fd.get("message"),
      }),
    });

    if (res.ok) {
      setStatus("sent");
    } else {
      const data = await res.json().catch(() => ({}));
      setErrorMsg(data.error || "Something went wrong. Please try again.");
      setStatus("error");
    }
  }

  return (
    <>
      <div className="py-24 px-6 border-b" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
        <div className="max-w-4xl mx-auto">
          <p className="text-xs font-semibold tracking-widest text-[#5e9bff] mb-4 uppercase">Get In Touch</p>
          <h1 className="font-display font-bold text-5xl md:text-6xl text-[#f5f5f7] leading-tight">
            Let&apos;s build something extraordinary.
          </h1>
        </div>
      </div>

      <section className="py-20 px-6">
        <div className="max-w-2xl mx-auto">
          {status === "sent" ? (
            <div className="rounded-xl p-8 border text-center" style={{ background: "#0a0a0a", borderColor: "rgba(255,255,255,0.08)" }}>
              <div className="text-4xl mb-4">✓</div>
              <h2 className="font-display font-semibold text-2xl text-[#f5f5f7] mb-2">Message sent!</h2>
              <p className="text-[#a1a1a6] mb-6">I&apos;ll get back to you soon.</p>
              <button onClick={() => setStatus("idle")} className="px-6 py-2.5 rounded-full bg-[#5e9bff] text-black text-sm font-medium hover:bg-[#7ab0ff] transition-colors">
                Send another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid gap-5">
              {status === "error" && (
                <div className="rounded-lg px-4 py-3 text-sm text-red-400 border border-red-900/40 bg-red-900/10">
                  {errorMsg}
                </div>
              )}
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="grid gap-1.5">
                  <label className="text-sm text-[#a1a1a6]">Name <span className="text-[#5e9bff]">*</span></label>
                  <input name="name" required placeholder="Your name"
                    className="w-full rounded-lg px-4 py-3 text-sm text-[#f5f5f7] border outline-none focus:border-[#5e9bff] transition-colors"
                    style={{ background: "#0a0a0a", borderColor: "rgba(255,255,255,0.12)" }} />
                </div>
                <div className="grid gap-1.5">
                  <label className="text-sm text-[#a1a1a6]">Email <span className="text-[#5e9bff]">*</span></label>
                  <input name="email" type="email" required placeholder="you@email.com"
                    className="w-full rounded-lg px-4 py-3 text-sm text-[#f5f5f7] border outline-none focus:border-[#5e9bff] transition-colors"
                    style={{ background: "#0a0a0a", borderColor: "rgba(255,255,255,0.12)" }} />
                </div>
              </div>
              <div className="grid gap-1.5">
                <label className="text-sm text-[#a1a1a6]">Subject</label>
                <input name="subject" placeholder="What&apos;s this about?"
                  className="w-full rounded-lg px-4 py-3 text-sm text-[#f5f5f7] border outline-none focus:border-[#5e9bff] transition-colors"
                  style={{ background: "#0a0a0a", borderColor: "rgba(255,255,255,0.12)" }} />
              </div>
              <div className="grid gap-1.5">
                <label className="text-sm text-[#a1a1a6]">Message <span className="text-[#5e9bff]">*</span></label>
                <textarea name="message" required rows={5} placeholder="Tell me about your project or idea..."
                  className="w-full rounded-lg px-4 py-3 text-sm text-[#f5f5f7] border outline-none focus:border-[#5e9bff] transition-colors resize-none"
                  style={{ background: "#0a0a0a", borderColor: "rgba(255,255,255,0.12)" }} />
              </div>
              <div className="grid gap-1.5">
                <label className="text-sm text-[#a1a1a6]">
                  Quick check: what is <strong className="text-[#f5f5f7]">{captcha.question}</strong>? <span className="text-[#5e9bff]">*</span>
                </label>
                <input name="captcha_answer" type="number" required placeholder="Answer" style={{ maxWidth: 120, background: "#0a0a0a", borderColor: "rgba(255,255,255,0.12)" }}
                  className="rounded-lg px-4 py-3 text-sm text-[#f5f5f7] border outline-none focus:border-[#5e9bff] transition-colors" />
              </div>
              <button type="submit" disabled={status === "sending"}
                className="w-full py-3.5 rounded-full font-medium text-sm bg-[#5e9bff] text-black hover:bg-[#7ab0ff] transition-colors disabled:opacity-50">
                {status === "sending" ? "Sending…" : "Send Message →"}
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
