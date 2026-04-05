import { prisma } from "@/lib/prisma";

export const revalidate = 60;
export const metadata = { title: "Beyond the Code — Shantanu Mallik" };

const DEFAULTS = [
  { icon: "⛰", title: "Hiking", description: "Mountains are the only place I find the same clarity I get from a well-designed system. I've trekked the Himalayas, and I'm always planning the next one." },
  { icon: "🎸", title: "Guitar", description: "I play often enough to improve slowly, poorly enough to stay humble. There's something in tracing why a chord progression doesn't resolve that feels a lot like debugging." },
  { icon: "📷", title: "Photography", description: "Mostly landscapes and light. I moved from phone shots to something more deliberate — paying attention to what a scene looks like before I frame it." },
  { icon: "🧭", title: "Wandering", description: "Buddhist temples in Mussoorie, rooftop sessions in the hills, random detours with no agenda. Some of my best ideas arrived in places I had no reason to be." },
];

export default async function BeyondPage() {
  const dbCards = await prisma.beyondCard.findMany({ orderBy: { order: "asc" } });
  const cards = dbCards.length > 0 ? dbCards : DEFAULTS;

  return (
    <>
      <div className="py-24 px-6 border-b" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
        <div className="max-w-4xl mx-auto">
          <p className="text-xs font-semibold tracking-widest text-[#5e9bff] mb-4 uppercase">Beyond the Code</p>
          <h1 className="font-display font-bold text-5xl md:text-6xl text-[#f5f5f7] leading-tight">
            When I&apos;m not writing systems<br />that think, I&apos;m out finding<br />places that do.
          </h1>
        </div>
      </div>

      {/* Cards */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <p className="text-xs font-semibold tracking-widest text-[#5e9bff] mb-2 uppercase">What keeps me alive outside work</p>
          <h2 className="font-display font-bold text-3xl text-[#f5f5f7] mb-12">A few things I do obsessively.</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {cards.map((c, i) => (
              <div key={i} className="rounded-xl p-6 border" style={{ background: "#0a0a0a", borderColor: "rgba(255,255,255,0.08)" }}>
                <div className="text-4xl mb-4">{c.icon}</div>
                <h3 className="font-display font-semibold text-lg text-[#f5f5f7] mb-2">{c.title}</h3>
                <p className="text-[#a1a1a6] text-sm leading-relaxed">{c.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
