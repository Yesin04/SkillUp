// Petites fonctions qui isolent l'accès au localStorage.
// localStorage ne stocke que du TEXTE : on convertit avec JSON.stringify / JSON.parse.

export function loadArray(key) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const data = JSON.parse(raw);
    if (!Array.isArray(data)) return [];
    // On ne garde que les objets valides (un localStorage modifié à la main ne doit pas faire planter l'app).
    return data.filter((item) => item && typeof item === "object" && item.id);
  } catch {
    // JSON corrompu ou localStorage indisponible : on repart d'une liste vide.
    return [];
  }
}

export function saveArray(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Stockage plein ou désactivé : l'application continue de fonctionner en mémoire.
  }
}
