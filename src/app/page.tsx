import { prisma } from "@/lib/prisma";
import Link from "next/link";
import Image from "next/image";

export const revalidate = 60;

export default async function HomePage() {
  const about = await prisma.about.findFirst();

  return (
    <section className="min-h-[calc(100vh-64px)] flex items-center px-6 py-20">
      <div className="max-w-6xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="font-display font-bold text-5xl md:text-6xl leading-tight text-[#f5f5f7] mb-4">
            Hi, I&apos;m Shantanu Mallik.
          </h1>
          <h2 className="font-display font-semibold text-2xl md:text-3xl text-[#c8c8cc] mb-5">
            {about?.heroRole ?? "Software Systems Engineer & PV Engineer."}
          </h2>
          <p className="text-[#c8c8cc] text-lg leading-relaxed mb-8 max-w-xl">
            {about?.heroTagline ?? "I automate the hard parts, build systems that reason, and ship things that work at scale."}
          </p>
          <div className="flex gap-4 flex-wrap">
            <Link href="/projects" className="px-6 py-3 rounded-full font-medium text-sm bg-[#5e9bff] text-black hover:bg-[#7ab0ff] transition-colors">
              View Work
            </Link>
            <Link href="/contact" className="px-6 py-3 rounded-full font-medium text-sm border text-[#f5f5f7] hover:bg-white/5 transition-colors" style={{borderColor:"rgba(255,255,255,0.2)"}}>
              Get In Touch
            </Link>
          </div>
        </div>
        <div className="flex justify-center md:justify-end">
          <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-2" style={{borderColor:"rgba(255,255,255,0.12)"}}>
            <Image src="/images/shantanu.jpg" alt="Shantanu Mallik" width={320} height={320} className="object-cover w-full h-full" priority />
          </div>
        </div>
      </div>
    </section>
  );
}
