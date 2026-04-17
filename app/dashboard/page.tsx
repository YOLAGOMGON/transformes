import { getSessionUser } from "@/lib/auth-session";

export default async function DashboardPage() {
  const session = await getSessionUser();

  return (
    <section className="flex flex-col gap-6">
      <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="mt-2 text-white/70">
          Sesión activa para <span className="font-semibold">{session?.email}</span>
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <h2 className="text-lg font-semibold">Embedding</h2>
          <p className="mt-2 text-sm text-white/70">
            Genera embeddings con Gemini y compara modelos.
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <h2 className="text-lg font-semibold">Transformes</h2>
          <p className="mt-2 text-sm text-white/70">
            Convierte frases en vectores y analiza similitud.
          </p>
        </div>
      </div>
    </section>
  );
}
