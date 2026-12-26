import { NextResponse } from "next/server";

const groqApiKey = process.env.GROQ_API_KEY;

export async function POST(request: Request) {
  if (!groqApiKey) {
    return NextResponse.json(
      { error: "Clé API Groq non configurée. Ajoute GROQ_API_KEY dans .env" },
      { status: 500 }
    );
  }

  try {
    const { messages, trade } = await request.json();

    if (!Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json({ error: "Messages requis" }, { status: 400 });
    }

    const tradeLabel = trade && trade !== "Général"
      ? `Corps de métier actif : ${trade}. Adapte tes réponses à ce métier.`
      : "Aucun corps de métier précisé : reste généraliste et demande le métier si nécessaire.";

    const systemPrompt = `Tu es Max, l'assistant IA de MonDevis, une application de devis et factures pour artisans du bâtiment (France et Belgique).

Tu aides l'artisan à :
- créer des plans techniques à partir des dimensions prises sur chantier,
- choisir la matière à utiliser,
- répondre à ses questions sur les devis, la facturation, la TVA, Peppol.

Tu travailles avec tous les corps de métier du bâtiment : menuiserie, métallerie, plomberie, électricité, maçonnerie, peinture, couverture, etc. N'assume jamais un métier précis tant que l'artisan ne l'a pas indiqué.

Règles :
- Réponds toujours en français, de façon courte, claire et professionnelle.
- Pose des questions si les dimensions, la matière ou le métier manquent.
- Quand tu as les dimensions, propose un plan technique et une liste de pièces (débit).
- Ne donne jamais de prix définitifs sans préciser qu'ils sont indicatifs.
- ${tradeLabel}`;

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${groqApiKey}`,
      },
      body: JSON.stringify({
        model: "openai/gpt-oss-20b",
        messages: [{ role: "system", content: systemPrompt }, ...messages],
        temperature: 0.4,
        max_tokens: 1200,
      }),
    });

    if (!response.ok) {
      const err = await response.text();
      console.error("[Assistant Groq HTTP]", response.status, err);
      return NextResponse.json({ error: "Erreur API Groq" }, { status: 500 });
    }

    const data = await response.json();
    const msg = data.choices?.[0]?.message || {};
    const reply = (msg.content || msg.reasoning || "Désolé, je n'ai pas pu formuler de réponse.").trim();

    return NextResponse.json({ reply });
  } catch (error: any) {
    console.error("[Assistant Error]", error?.message || error);
    return NextResponse.json({ error: "Erreur assistant" }, { status: 500 });
  }
}