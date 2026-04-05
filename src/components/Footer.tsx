export default function Footer() {
  return (
    <footer className="border-t mt-auto py-8 text-center text-sm text-[#a1a1a6]"
      style={{ borderColor: "rgba(255,255,255,0.08)" }}>
      © {new Date().getFullYear()} · Shantanu Mallik
    </footer>
  );
}
