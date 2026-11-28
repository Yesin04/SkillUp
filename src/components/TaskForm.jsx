import { useState } from "react";
import { todayISO } from "../utils/dates";

const EMPTY_FORM = { title: "", description: "", dueDate: "" };

// Formulaire CONTRÔLÉ : la valeur de chaque champ vient de l'état React (value + onChange).
export default function TaskForm({ onAddTask }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  function handleChange(event) {
    const { name, value } = event.target;
    // Immutabilité : on crée un NOUVEL objet au lieu de modifier l'ancien.
    setForm({ ...form, [name]: value });
    // On efface l'erreur du champ dès que l'utilisateur corrige.
    if (errors[name]) setErrors({ ...errors, [name]: "" });
  }

  function validate() {
    const newErrors = {};
    const title = form.title.trim();

    if (!title) newErrors.title = "Le titre est obligatoire.";
    else if (title.length < 2) newErrors.title = "Le titre doit contenir au moins 2 caractères.";
    else if (title.length > 80) newErrors.title = "Le titre ne doit pas dépasser 80 caractères.";

    if (form.description.length > 300) newErrors.description = "La description ne doit pas dépasser 300 caractères.";

    if (form.dueDate && form.dueDate < todayISO()) newErrors.dueDate = "L'échéance ne peut pas être dans le passé.";

    return newErrors;
  }

  function handleSubmit(event) {
    event.preventDefault(); // empêche le rechargement de la page
    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    onAddTask({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, // identifiant unique et stable
      title: form.title.trim(),
      description: form.description.trim(),
      dueDate: form.dueDate,
      status: "En cours",
    });
    setForm(EMPTY_FORM);
  }

  return (
    <form className="card task-form" onSubmit={handleSubmit} noValidate>
      <h2>Nouvelle tâche</h2>

      <div className="field">
        <label htmlFor="title">Titre <span className="required">*</span></label>
        <input
          id="title"
          name="title"
          type="text"
          placeholder="Ex. Réviser les Hooks React"
          value={form.title}
          onChange={handleChange}
          className={errors.title ? "input input--error" : "input"}
        />
        {errors.title && <p className="field-error">{errors.title}</p>}
      </div>

      <div className="field">
        <label htmlFor="description">Description <span className="optional">(optionnel)</span></label>
        <textarea
          id="description"
          name="description"
          rows="3"
          placeholder="Chapitres, exercices, points à retenir..."
          value={form.description}
          onChange={handleChange}
          className={errors.description ? "input input--error" : "input"}
        />
        {errors.description && <p className="field-error">{errors.description}</p>}
      </div>

      <div className="field">
        <label htmlFor="dueDate">Échéance <span className="optional">(optionnel)</span></label>
        <input
          id="dueDate"
          name="dueDate"
          type="date"
          value={form.dueDate}
          onChange={handleChange}
          className={errors.dueDate ? "input input--error" : "input"}
        />
        {errors.dueDate && <p className="field-error">{errors.dueDate}</p>}
      </div>

      <button type="submit" className="btn btn--primary btn--block">Ajouter la tâche</button>
    </form>
  );
}
