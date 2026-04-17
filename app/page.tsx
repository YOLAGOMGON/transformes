export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-950 text-white">
      <header className="border-b border-white/10">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-4">
          <span className="text-lg font-semibold">Transformes AI</span>
          <div className="flex gap-3">
            <a
              className="rounded-full border border-white/20 px-4 py-2 text-sm transition hover:bg-white/10"
              href="/login"
            >
              Iniciar sesión
            </a>
            <a
              className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
              href="/register"
            >
              Crear cuenta
            </a>
          </div>
        </div>
      </header>
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-10 px-6 py-16">
        <div className="flex flex-col gap-4">
          <h1 className="text-4xl font-semibold leading-tight">
            Panel para embeddings y transformes con Gemini
          </h1>
          <p className="max-w-2xl text-lg text-white/70">
            Regístrate, accede a tu dashboard y compara embeddings entre los
            modelos <span className="font-semibold">embedding-004</span> y{" "}
            <span className="font-semibold">text-embedding-004</span>.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h2 className="text-lg font-semibold">Registro y Login</h2>
            <p className="mt-2 text-sm text-white/70">
              Autenticación segura con MongoDB, JWT y cookies HttpOnly.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h2 className="text-lg font-semibold">Dashboard</h2>
            <p className="mt-2 text-sm text-white/70">
              Navbar con acceso rápido a Embedding y Transformes.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h2 className="text-lg font-semibold">Comparador</h2>
            <p className="mt-2 text-sm text-white/70">
              Envía una frase, genera vectores y calcula similitud.
            </p>
          </div>
        </div>
        <div>
          <a
            className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
            href="/register"
          >
            Empezar ahora
          </a>
        </div>
      </main>
    </div>
  );
}
