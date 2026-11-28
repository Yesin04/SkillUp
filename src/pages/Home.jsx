import { Link } from "react-router-dom";

const MODULES = [
  { to: "/ressources", title: "Ressources", text: "Cherchez des livres et supports de cours dans le catalogue Open Library." },
  { to: "/favoris", title: "Favoris", text: "Gardez vos ressources prioritaires, même après avoir fermé le navigateur." },
  { to: "/revisions", title: "Révisions", text: "Planifiez vos tâches, suivez leur statut et tenez vos échéances." },
  { to: "/assistant", title: "Assistant IA", text: "Posez une question de cours et obtenez une explication claire." },
];

export default function Home({ favoritesCount, tasks }) {
  const doneCount = tasks.filter((task) => task.status === "Terminée").length;

  return (
    <>
      <section className="hero">
        <div className="hero__text">
          <h1>Apprenez avec méthode.</h1>
          <p>
            SkillUp rassemble vos lectures, vos révisions et un assistant qui explique
            vos cours, sur un seul bureau de travail.
          </p>
          <div className="hero__actions">
            <Link to="/ressources" className="btn btn--primary btn--lg">Explorer le catalogue</Link>
            <Link to="/assistant" className="btn btn--outline btn--lg">Poser une question</Link>
          </div>
        </div>

        {/* Fiche d'étude : affiche les VRAIES données de l'utilisateur */}
        <aside className="index-card" aria-label="Votre fiche d'étude">
          <h2>Ma fiche d'étude</h2>
          <dl>
            <div><dt>Ressources en favoris</dt><dd>{favoritesCount}</dd></div>
            <div><dt>Tâches de révision</dt><dd>{tasks.length}</dd></div>
            <div><dt>Tâches terminées</dt><dd>{doneCount}</dd></div>
          </dl>
        </aside>
      </section>

      <section className="catalogue">
        <h2>Les quatre tiroirs du bureau</h2>
        {MODULES.map((module) => (
          <Link key={module.to} to={module.to} className="drawer">
            <span className="drawer__label">{module.title}</span>
            <span className="drawer__text">{module.text}</span>
          </Link>
        ))}
      </section>
    </>
  );
}
