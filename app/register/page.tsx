type RegisterPageProps = {
  searchParams?: Promise<{
    error?: string;
  }>;
};

export default async function RegisterPage({ searchParams }: RegisterPageProps) {
  const resolvedParams = await searchParams;
  const errorMessage =
    resolvedParams?.error === "1"
      ? "Este correo ya está registrado."
      : resolvedParams?.error === "2"
        ? "Email y contraseña son obligatorios."
        : "";

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto flex w-full max-w-md flex-col gap-6 px-6 py-16">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-semibold">Crear cuenta</h1>
          <p className="text-white/70">
            Regístrate para acceder al panel de embeddings.
          </p>
        </div>
        <form
          action="/api/auth/register-form"
          method="post"
          className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/5 p-6"
        >
          <label className="flex flex-col gap-2 text-sm">
            Correo
            <input
              className="rounded-lg border border-white/10 bg-slate-900 px-3 py-2 text-white"
              type="email"
              name="email"
              required
            />
          </label>
          <label className="flex flex-col gap-2 text-sm">
            Contraseña
            <input
              className="rounded-lg border border-white/10 bg-slate-900 px-3 py-2 text-white"
              type="password"
              name="password"
              required
            />
          </label>
          {errorMessage ? (
            <p className="text-sm text-red-300">{errorMessage}</p>
          ) : null}
          <button
            className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
            type="submit"
          >
            Registrarme
          </button>
          <a
            className="text-sm text-white/70 underline-offset-4 hover:underline"
            href="/login"
          >
            Ya tengo cuenta
          </a>
        </form>
      </div>
    </div>
  );
}
