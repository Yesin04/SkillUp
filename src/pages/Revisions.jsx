import { useState } from "react";
import PageHeader from "../components/PageHeader";
import TaskForm from "../components/TaskForm";
import TaskCard from "../components/TaskCard";
import EmptyState from "../components/EmptyState";

const FILTERS = ["Toutes", "En cours", "Terminées"];

export default function Revisions({ tasks, onAddTask, onToggleTask, onDeleteTask }) {
  const [filter, setFilter] = useState("Toutes");

  const doneCount = tasks.filter((task) => task.status === "Terminée").length;
  const progress = tasks.length === 0 ? 0 : Math.round((doneCount / tasks.length) * 100);

  // Valeur DÉRIVÉE de l'état : pas besoin d'un useState supplémentaire.
  const visibleTasks = tasks.filter((task) => {
    if (filter === "En cours") return task.status === "En cours";
    if (filter === "Terminées") return task.status === "Terminée";
    return true;
  });

  function countFor(name) {
    if (name === "En cours") return tasks.length - doneCount;
    if (name === "Terminées") return doneCount;
    return tasks.length;
  }

  return (
    <>
      <PageHeader title="Mes révisions" subtitle="Planifiez vos sessions et suivez votre avancement." />

      <div className="layout-two">
        <TaskForm onAddTask={onAddTask} />

        <section>
          <div className="card progress-card">
            <div className="progress-card__top">
              <strong>Progression</strong>
              <span>{doneCount}/{tasks.length} terminée(s) · {progress}%</span>
            </div>
            <div className="progress" role="progressbar" aria-valuenow={progress} aria-valuemin="0" aria-valuemax="100">
              <div className="progress__bar" style={{ width: `${progress}%` }} />
            </div>
          </div>

          <div className="filters" role="tablist" aria-label="Filtrer les tâches">
            {FILTERS.map((name) => (
              <button
                key={name}
                role="tab"
                aria-selected={filter === name}
                className={filter === name ? "chip is-active" : "chip"}
                onClick={() => setFilter(name)}
              >
                {name} <span className="chip__count">{countFor(name)}</span>
              </button>
            ))}
          </div>

          {visibleTasks.length === 0 ? (
            <EmptyState
              icon={tasks.length === 0 ? "✎" : "✓"}
              title={tasks.length === 0 ? "Aucune tâche" : "Rien à afficher ici"}
              text={
                tasks.length === 0
                  ? "Ajoutez votre première tâche de révision avec le formulaire."
                  : "Aucune tâche ne correspond à ce filtre."
              }
            />
          ) : (
            <ul className="task-list">
              {visibleTasks.map((task) => (
                <TaskCard key={task.id} task={task} onToggleStatus={onToggleTask} onDelete={onDeleteTask} />
              ))}
            </ul>
          )}
        </section>
      </div>
    </>
  );
}
