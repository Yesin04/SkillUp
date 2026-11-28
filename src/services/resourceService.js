// Service d'accès à l'API publique Open Library (https://openlibrary.org/developers/api)
// Aucune clé API n'est nécessaire.

const SEARCH_URL = "https://openlibrary.org/search.json";
const DEFAULT_QUERY = 'subject:"programming"'; // affiché quand rien n'est saisi

// Catégories proposées dans le filtre (valeur = sujet Open Library).
export const CATEGORIES = [
  { value: "", label: "Toutes les catégories" },
  { value: "programming", label: "Programmation" },
  { value: "javascript", label: "JavaScript" },
  { value: "python", label: "Python" },
  { value: "web development", label: "Développement web" },
  { value: "databases", label: "Bases de données" },
  { value: "algorithms", label: "Algorithmes" },
  { value: "artificial intelligence", label: "Intelligence artificielle" },
  { value: "computer networks", label: "Réseaux" },
  { value: "mathematics", label: "Mathématiques" },
];

// Transforme un document brut de l'API en un objet simple, propre à notre application.
function normalizeResource(doc) {
  return {
    id: doc.key, // ex. "/works/OL45883W" : identifiant unique et stable
    title: doc.title || "Titre inconnu",
    author: doc.author_name?.slice(0, 2).join(", ") || "Auteur inconnu",
    year: doc.first_publish_year || null,
    pages: doc.number_of_pages_median || null,
    subjects: (doc.subject || []).filter((s) => s.length <= 28).slice(0, 3),
    coverUrl: doc.cover_i
      ? `https://covers.openlibrary.org/b/id/${doc.cover_i}-M.jpg`
      : null,
    url: `https://openlibrary.org${doc.key}`,
  };
}

export async function searchResources({ query, category, limit = 24 }) {
  const parts = [];
  if (query.trim()) parts.push(query.trim());
  if (category) parts.push(`subject:"${category}"`);
  const q = parts.length > 0 ? parts.join(" ") : DEFAULT_QUERY;

  const params = new URLSearchParams({
    q,
    limit: String(limit),
    fields: "key,title,author_name,cover_i,first_publish_year,subject,number_of_pages_median",
  });

  let response;
  try {
    response = await fetch(`${SEARCH_URL}?${params}`);
  } catch {
    // fetch() ne rejette que pour les erreurs RÉSEAU (pas de connexion, DNS, etc.)
    throw new Error("Impossible de joindre Open Library. Vérifiez votre connexion Internet.");
  }

  // fetch() ne rejette PAS pour un code 404/500 : il faut tester response.ok soi-même.
  if (!response.ok) {
    throw new Error(`Open Library a rencontré un problème (code ${response.status}). Réessayez dans un instant.`);
  }

  const data = await response.json();
  return {
    total: data.numFound ?? 0,
    items: (data.docs || [])
      .filter((doc) => doc.key) // sans identifiant on ne peut pas gérer les favoris
      .map(normalizeResource)
      .filter((resource, index, list) => list.findIndex((r) => r.id === resource.id) === index), // pas de doublons
  };
}
