import { Trash } from "lucide-react";
import { CheckCircle } from "lucide-react";
import "./TaskList.css";

function TaskList({ tasks, onDelete, onComplete }) {
  const iconSize = 16;

  return (
    <div className="task-list-container">
      <div className="list-header">
        <h2>À faire</h2>
        <span className="task-count">{tasks.length}</span>
      </div>
      
      <ul className="task-list">
        {tasks.map((task) => (
          <li key={task.id} className="task-item">
            <div className="task-content">
              <h3 className="task-title">{task.title}</h3>
              <p className="task-description">{task.desc}</p>
            </div>
            <div className="task-actions">
              <button 
                onClick={() => onComplete(task.id)} 
                className="btn-action btn-complete"
                title="Marquer comme terminée"
              >
                <CheckCircle size={iconSize} />
              </button>
              <button 
                onClick={() => onDelete(task.id)} 
                className="btn-action btn-delete"
                title="Supprimer"
              >
                <Trash size={iconSize} />
              </button>
            </div>
          </li>
        ))}
      </ul>
      
      {tasks.length === 0 && (
        <div className="empty-state">
          <p>Aucune tâche à faire</p>
          <span>...</span>
        </div>
      )}
    </div>
  );
}

export default TaskList;