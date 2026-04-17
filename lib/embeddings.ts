import { GoogleGenerativeAI } from "@google/generative-ai";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

if (!GEMINI_API_KEY) {
  throw new Error("Falta la variable de entorno GEMINI_API_KEY.");
}

const client = new GoogleGenerativeAI(GEMINI_API_KEY);

export async function generateEmbedding(
  model: "embedding-004" | "text-embedding-004",
  text: string
) {
  const embedModel = client.getGenerativeModel({ model });
  const result = await embedModel.embedContent(text);
  return result.embedding.values;
}

export function cosineSimilarity(a: number[], b: number[]) {
  if (a.length !== b.length) {
    throw new Error("Los vectores deben tener la misma longitud.");
  }

  let dot = 0;
  let normA = 0;
  let normB = 0;

  for (let i = 0; i < a.length; i += 1) {
    const va = a[i];
    const vb = b[i];
    dot += va * vb;
    normA += va * va;
    normB += vb * vb;
  }

  if (normA === 0 || normB === 0) {
    return 0;
  }

  return dot / (Math.sqrt(normA) * Math.sqrt(normB));
}
