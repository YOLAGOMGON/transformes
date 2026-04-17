"use client";

import { useState } from "react";

type EmbeddingResponse = {
  text: string;
  embeddingA: number[];
  embeddingB: number[];
  similarity: number;
};

export default function TransformesPage() {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<EmbeddingResponse | null>(null);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    setResult(null);

    const response = await fetch("/api/embeddings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });

    if (!response.ok) {
      const data = (await response.json()) as { error?: string };
      setError(data.error ?? "No se pudo transformar la frase.");
      setLoading(false);
      return;
    }

    const data = (await response.json()) as EmbeddingResponse;
    setResult(data);
    setLoading(false);
  };

  return (
    <section className="flex flex-col gap-6">
      <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
        <h1 className="text-2xl font-semibold">Transformes</h1>
        <p className="mt-2 text-white/70">
          Convierte la frase a vector y compara modelos Gemini.
        </p>
      </div>
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/5 p-6"
      >
        <label className="flex flex-col gap-2 text-sm">
          Frase a convertir
          <input
            className="rounded-lg border border-white/10 bg-slate-900 px-3 py-2 text-white"
            value={text}
            onChange={(event) => setText(event.target.value)}
            placeholder="Escribe una frase"
            required
          />
        </label>
        {error ? <p className="text-sm text-red-300">{error}</p> : null}
        <button
          className="w-fit rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-slate-200 disabled:cursor-not-allowed disabled:opacity-60"
          type="submit"
          disabled={loading}
        >
          {loading ? "Procesando..." : "Procesar"}
        </button>
      </form>
      {result ? (
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <h2 className="text-lg font-semibold">Resultado</h2>
          <p className="mt-2 text-sm text-white/70">
            Similitud coseno entre modelos:{" "}
            <span className="font-semibold">
              {result.similarity.toFixed(4)}
            </span>
          </p>
        </div>
      ) : null}
    </section>
  );
}
