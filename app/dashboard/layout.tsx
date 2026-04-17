import Link from "next/link";

const navLinks = [
  { href: "/dashboard", label: "Inicio" },
  { href: "/dashboard/embeddings", label: "Embedding" },
  { href: "/dashboard/transformes", label: "Transformes" },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <nav className="border-b border-white/10">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
          <Link className="text-lg font-semibold" href="/dashboard">
            Transformes AI
          </Link>
          <div className="flex items-center gap-4 text-sm">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full border border-white/10 px-4 py-2 transition hover:bg-white/10"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <form action="/api/auth/logout" method="post">
            <button
              className="rounded-full border border-white/20 px-4 py-2 text-sm transition hover:bg-white/10"
              type="submit"
            >
              Salir
            </button>
          </form>
        </div>
      </nav>
      <div className="mx-auto w-full max-w-6xl px-6 py-10">{children}</div>
    </div>
  );
}
