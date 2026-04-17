import { NextResponse } from "next/server";
import { generateEmbedding, cosineSimilarity } from "@/lib/embeddings";
import { getSessionUser } from "@/lib/auth-session";

type EmbeddingPayload = {
  text?: string;
};

export async function POST(request: Request) {
  const session = await getSessionUser();
  if (!session) {
    return NextResponse.json({ error: "No autorizado." }, { status: 401 });
  }

  const body = (await request.json()) as EmbeddingPayload;
  const text = body.text?.trim();

  if (!text) {
    return NextResponse.json(
      { error: "Debes enviar una frase." },
      { status: 400 }
    );
  }

  const [embeddingA, embeddingB] = await Promise.all([
    generateEmbedding("embedding-004", text),
    generateEmbedding("text-embedding-004", text),
  ]);

  const similarity = cosineSimilarity(embeddingA, embeddingB);

  return NextResponse.json({
    text,
    embeddingA,
    embeddingB,
    similarity,
  });
}
