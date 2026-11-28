import PageHeader from "../components/PageHeader";
import ResourceCard from "../components/ResourceCard";
import EmptyState from "../components/EmptyState";

export default function Favorites({ favorites, onToggleFavorite }) {
  return (
    <>
      <PageHeader
        title="Mes favoris"
        subtitle={`${favorites.length} ressource(s) sauvegardée(s) sur cet appareil.`}
      />

      {favorites.length === 0 ? (
        <EmptyState
          icon="+"
          title="Aucun favori pour le moment"
          text="Parcourez le catalogue et cliquez sur le cœur d'une ressource pour la retrouver ici."
          actionLabel="Parcourir les ressources"
          actionTo="/ressources"
        />
      ) : (
        <div className="grid grid--cards">
          {favorites.map((resource) => (
            <ResourceCard
              key={resource.id}
              resource={resource}
              isFavorite={true}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      )}
    </>
  );
}
