=====================================================================
 SkillUp - Plateforme d'apprentissage React
 Projet pratique DS (30%) - Module Frameworks Web (React.js)
 IIT - 3eme Licence GLSI - Annee universitaire 2026-2027
=====================================================================

AUTEUR (travail INDIVIDUEL - Option B) :
  Nom et prenom : [REMPLACER PAR VOTRE NOM ET PRENOM]
  Groupe        : [REMPLACER PAR VOTRE GROUPE]

---------------------------------------------------------------------
1. DESCRIPTION
---------------------------------------------------------------------
SkillUp est une application web (SPA) React qui permet aux etudiants de
rechercher des ressources pedagogiques, de gerer leurs favoris, de
planifier leurs taches de revision et de poser des questions a un
assistant IA.

---------------------------------------------------------------------
2. FONCTIONNALITES
---------------------------------------------------------------------
- Catalogue (/ressources) : donnees reelles de l'API Open Library, cartes
  (titre, auteur, categorie, couverture, annee), recherche textuelle,
  filtre par categorie, spinner, gestion des resultats vides, message
  d'erreur convivial et bouton "Reessayer".
- Favoris (/favoris) : ajout/retrait depuis chaque carte, sans doublon,
  sauvegarde dans le localStorage, etat vide explicite.
- Revisions (/revisions) : formulaire controle avec validation (titre
  obligatoire ; description et echeance optionnelles), statut
  "En cours" / "Terminee", suppression, filtres Toutes / En cours /
  Terminees, sauvegarde localStorage, barre de progression (bonus).
- Assistant IA (/assistant) : questions/reponses via l'API Google Gemini,
  bouton "Poser la question" desactive si le champ est vide ou pendant
  l'appel, "L'assistant reflechit...", gestion des erreurs, "Reessayer".
- Navigation : React Router, barre persistante avec NavLink (page active
  mise en valeur), design responsive (menu mobile).
- Accueil : page de presentation + mini-statistiques (bonus).

Perimetre Option B (travail individuel) :
  - Route /ressources/:id : NON implementee (facultative).
  - Barre de progression et statistiques d'accueil : fournies en bonus.

---------------------------------------------------------------------
3. TECHNOLOGIES
---------------------------------------------------------------------
Vite 6, React 19, React Router DOM 6, CSS (sans bibliotheque UI),
API Open Library (fetch), API Google Gemini (fetch), localStorage.

---------------------------------------------------------------------
4. INSTALLATION ET LANCEMENT
---------------------------------------------------------------------
Prerequis : Node.js (version LTS, 20 ou plus) - https://nodejs.org

  1) Ouvrir un terminal dans le dossier du projet (celui qui contient
     package.json), puis installer les dependances :

        npm install

  2) Configurer la cle de l'assistant IA (voir section 5).

  3) Lancer le projet :

        npm run dev

     Ouvrir l'adresse affichee dans le terminal (par defaut
     http://localhost:5173).

---------------------------------------------------------------------
5. CONFIGURATION DE LA CLE API (.env.local)
---------------------------------------------------------------------
  1) Obtenir une cle gratuite : https://aistudio.google.com/apikey
     (compte Google requis).

  2) A la racine du projet (a cote de package.json), creer un fichier
     nomme exactement  .env.local  avec ce contenu :

        VITE_AI_API_KEY=votre_cle_ici

     (Un modele est fourni dans le fichier .env.example.)
     Option : VITE_AI_MODEL=nom_du_modele pour changer de modele Gemini
     (valeur par defaut : gemini-3.1-flash-lite).

  3) IMPORTANT : redemarrer "npm run dev" apres toute modification de
     .env.local.

  La cle n'est jamais ecrite dans le code source : elle est lue avec
  import.meta.env.VITE_AI_API_KEY.

  Limite de securite : dans une application Vite cote client, les
  variables VITE_* sont incluses dans le code envoye au navigateur ; la
  cle reste donc visible pour quiconque inspecte l'application. C'est
  acceptable pour un projet pedagogique local avec une cle gratuite,
  mais une application publique necessiterait un petit serveur (backend)
  qui garde la cle secrete et relaie les requetes.

  Sans cle valide, l'application fonctionne, sauf l'assistant IA qui
  affiche un message explicite.

---------------------------------------------------------------------
6. ROUTES
---------------------------------------------------------------------
  /            Accueil
  /ressources  Catalogue de ressources
  /favoris     Favoris
  /revisions   Gestion des revisions
  /assistant   Assistant IA

---------------------------------------------------------------------
7. STRUCTURE DU PROJET
---------------------------------------------------------------------
  index.html, package.json, vite.config.js, .env.example
  public/favicon.svg
  src/
    main.jsx            point d'entree + BrowserRouter
    App.jsx             routes + etat partage (favoris, taches) + localStorage
    components/         Navbar, ResourceCard, TaskForm, TaskCard, Loading,
                        ErrorMessage, EmptyState, PageHeader
    pages/              Home, Resources, Favorites, Revisions, Assistant
    services/           resourceService.js (Open Library), aiService.js (Gemini)
    utils/              storage.js (localStorage), dates.js
    styles/index.css    design system

---------------------------------------------------------------------
8. IDENTITE VISUELLE (CSS)
---------------------------------------------------------------------
Theme "catalogue de bibliotheque" : vert bouteille, laiton et rouge
signet. Barre laterale (barre du haut sur mobile), fiches cartonnees,
couvertures de livres, papier ligne pour l'assistant. Tout le style est
dans un seul fichier : src/styles/index.css (variables CSS en haut).
Les polices (Bricolage Grotesque et DM Sans) sont chargees depuis Google
Fonts dans index.html ; sans Internet, des polices systeme les
remplacent automatiquement et l'application reste utilisable.
