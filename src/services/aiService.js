// Service d'appel à l'API Google Gemini (REST, via fetch).
// La clé est lue dans .env.local grâce à import.meta.env (jamais écrite en dur).

const API_KEY = import.meta.env.VITE_AI_API_KEY;
const MODEL = import.meta.env.VITE_AI_MODEL || "gemini-3.1-flash-lite";
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`;

// Consignes données au modèle : rôle pédagogique + texte brut (pas de Markdown à parser).
const SYSTEM_PROMPT =
  "Tu es l'assistant pédagogique de SkillUp, une plateforme pour étudiants en informatique. " +
  "Réponds en français, de façon claire, structurée et accessible à un étudiant de licence. " +
  "Donne une explication courte puis, si utile, un petit exemple de code. " +
  "Écris en TEXTE BRUT : n'utilise pas de Markdown (pas de **, pas de #, pas de blocs ```).";

export function isAiConfigured() {
  return Boolean(API_KEY) && API_KEY !== "votre_cle_gemini_ici";
}

export async function askAssistant(question) {
  if (!isAiConfigured()) {
    throw new Error(
      "La clé API n'est pas configurée. Créez le fichier .env.local (voir README), ajoutez VITE_AI_API_KEY puis relancez « npm run dev »."
    );
  }

  let response;
  try {
    response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": API_KEY,
      },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
        contents: [{ role: "user", parts: [{ text: question }] }],
      }),
    });
  } catch {
    throw new Error("Erreur réseau : impossible de contacter le service IA. Vérifiez votre connexion.");
  }

  if (!response.ok) {
    // Le corps de l'erreur Gemini contient un message précis (ex. « API key not valid »).
    const errorBody = await response.json().catch(() => null);
    throw new Error(friendlyHttpError(response.status, errorBody?.error?.message || ""));
  }

  const data = await response.json();
  const text = data.candidates?.[0]?.content?.parts?.map((p) => p.text || "").join("").trim();

  if (!text) {
    throw new Error("L'assistant n'a renvoyé aucune réponse (contenu filtré ?). Reformulez votre question.");
  }
  return text;
}

function friendlyHttpError(status, apiMessage = "") {
  switch (status) {
    case 400:
      if (/api key/i.test(apiMessage)) {
        return "Clé API invalide. Vérifiez VITE_AI_API_KEY dans .env.local puis relancez « npm run dev ».";
      }
      return "La requête a été refusée par le service IA (code 400). Reformulez votre question.";
    case 401:
    case 403:
      return "Clé API refusée. Vérifiez VITE_AI_API_KEY dans .env.local (et que l'API Gemini est activée pour cette clé).";
    case 404:
      return `Le modèle « ${MODEL} » est introuvable ou indisponible pour votre compte. Changez VITE_AI_MODEL dans .env.local.`;
    case 429:
      return "Trop de requêtes (quota gratuit atteint). Patientez une minute puis réessayez.";
    case 500:
    case 503:
      return "Le service IA est momentanément surchargé ou indisponible. Réessayez dans quelques instants.";
    default:
      return `Le service IA a renvoyé une erreur (code ${status}).`;
  }
}
