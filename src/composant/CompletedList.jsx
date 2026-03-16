import { Trash } from "lucide-react";
import "./CompletedList.css";

function CompletedList({ tasks, onDelete }) {
  const iconSize = 16;

  return (
    <div className="completed-list-container">
      <div className="list-header">
        <h2>Terminées</h2>
        <span className="task-count completed-count">{tasks.length}</span>
      </div>
      
      <ul className="task-list">
        {tasks.map((task) => (
          <li key={task.id} className="task-item completed">
            <div className="task-content">
              <h3 className="task-title">{task.title}</h3>
              <p className="task-description">{task.desc}</p>
              <span className="completed-badge">✓ Complétée</span>
            </div>
            <div className="task-actions">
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
          <p>Aucune tâche terminée</p>
          <span>..</span>
        </div>
      )}
    </div>
  );
}

export default CompletedList;