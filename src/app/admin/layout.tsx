import { auth } from "@/lib/auth";
import AdminNav from "@/components/AdminNav";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();

  // Login page: no admin chrome
  if (!session) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen flex" style={{ background: "#050505" }}>
      <AdminNav />
      <div className="flex-1 md:ml-56">
        <div className="p-8">{children}</div>
      </div>
    </div>
  );
}
