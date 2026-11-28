import { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Resources from "./pages/Resources";
import Favorites from "./pages/Favorites";
import Revisions from "./pages/Revisions";
import Assistant from "./pages/Assistant";
import { loadArray, saveArray } from "./utils/storage";

const FAVORITES_KEY = "skillup_favorites";
const TASKS_KEY = "skillup_tasks";

export default function App() {
  // L'état partagé est "remonté" dans App : Navbar, Home, Resources et Favorites en ont besoin.
  // Initialisation paresseuse : la fonction ne s'exécute qu'au premier rendu (lecture du localStorage).
  const [favorites, setFavorites] = useState(() => loadArray(FAVORITES_KEY));
  const [tasks, setTasks] = useState(() => loadArray(TASKS_KEY));

  // Chaque fois que l'état change, on le sauvegarde dans le localStorage.
  useEffect(() => {
    saveArray(FAVORITES_KEY, favorites);
  }, [favorites]);

  useEffect(() => {
    saveArray(TASKS_KEY, tasks);
  }, [tasks]);

  // ----- Favoris -----
  function toggleFavorite(resource) {
    setFavorites((current) =>
      current.some((fav) => fav.id === resource.id)
        ? current.filter((fav) => fav.id !== resource.id) // retrait
        : [resource, ...current]                          // ajout (sans doublon possible)
    );
  }

  // ----- Tâches -----
  function addTask(task) {
    setTasks((current) => [task, ...current]);
  }

  function toggleTaskStatus(id) {
    setTasks((current) =>
      current.map((task) =>
        task.id === id
          ? { ...task, status: task.status === "Terminée" ? "En cours" : "Terminée" }
          : task
      )
    );
  }

  function deleteTask(id) {
    setTasks((current) => current.filter((task) => task.id !== id));
  }

  return (
    <div className="app">
      <Navbar favoritesCount={favorites.length} />

      <div className="content">
      <main className="container">
        <Routes>
          <Route path="/" element={<Home favoritesCount={favorites.length} tasks={tasks} />} />
          <Route
            path="/ressources"
            element={<Resources favorites={favorites} onToggleFavorite={toggleFavorite} />}
          />
          <Route
            path="/favoris"
            element={<Favorites favorites={favorites} onToggleFavorite={toggleFavorite} />}
          />
          <Route
            path="/revisions"
            element={
              <Revisions
                tasks={tasks}
                onAddTask={addTask}
                onToggleTask={toggleTaskStatus}
                onDeleteTask={deleteTask}
              />
            }
          />
          <Route path="/assistant" element={<Assistant />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <footer className="footer">SkillUp, projet React · IIT 3ème Licence GLSI</footer>
      </div>
    </div>
  );
}
