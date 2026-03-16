import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { Plus } from "lucide-react";
import "./TaskForm.css";

function TaskForm({ onAddTask }) {
  const iconSize = 16;
  const [formData, setFormData] = useState({
    title: "",
    desc: "",
  });

  function handleChange(event) {
    setFormData((previous) => ({
      ...previous,
      [event.target.name]: event.target.value,
    }));
  }

  function handleSubmit() {
    if (formData.title.trim() === "") return;
    
    const newTask = { 
      ...formData, 
      id: uuidv4(), 
      isComplete: false 
    };
    onAddTask(newTask);
    setFormData({ title: "", desc: "" });
  }

  return (
    <form className="task-form" onSubmit={(e) => e.preventDefault()}>
      <h2>Ajouter une nouvelle tâche</h2>
      <div className="form-group">
        <input
          type="text"
          name="title"
          placeholder="Titre de la tâche"
          onChange={handleChange}
          value={formData.title}
          className="form-input"
        />
        <input
          type="text"
          name="desc"
          placeholder="Description de la tâche"
          onChange={handleChange}
          value={formData.desc}
          className="form-input"
        />
        <button type="button" onClick={handleSubmit} className="btn btn-primary">
          <Plus size={iconSize} /> Ajouter
        </button>
      </div>
    </form>
  );
}

export default TaskForm;