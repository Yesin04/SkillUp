import { formatDate, todayISO } from "../utils/dates";

export default function TaskCard({ task, onToggleStatus, onDelete }) {
  const done = task.status === "Terminée";
  const overdue = !done && task.dueDate && task.dueDate < todayISO();

  return (
    <li className={done ? "card task-card is-done" : "card task-card"}>
      <button
        className={done ? "check is-checked" : "check"}
        onClick={() => onToggleStatus(task.id)}
        aria-label={done ? "Marquer comme en cours" : "Marquer comme terminée"}
        title={done ? "Marquer comme en cours" : "Marquer comme terminée"}
      >
        {done ? "✓" : ""}
      </button>

      <div className="task-card__body">
        <h3>{task.title}</h3>
        {task.description && <p className="task-card__desc">{task.description}</p>}
        <div className="task-card__meta">
          <span className={done ? "badge badge--success" : "badge badge--info"}>{task.status}</span>
          {task.dueDate && (
            <span className={overdue ? "badge badge--danger" : "badge"}>
              {overdue ? "En retard · " : "Échéance · "}
              {formatDate(task.dueDate)}
            </span>
          )}
        </div>
      </div>

      <button className="icon-btn" onClick={() => onDelete(task.id)} aria-label="Supprimer la tâche" title="Supprimer">
        Supprimer
      </button>
    </li>
  );
}
