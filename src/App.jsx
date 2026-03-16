import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { Plus } from "lucide-react";
import { Trash } from "lucide-react";
import { CheckCircle } from "lucide-react";

function App() {
  const iconSize = 16;
  const [formData, setFormData] = useState({
    title: "",
    desc: "",
  });

  const [taskList, setTaskList] = useState([]);

  function handleChange(event) {
    setFormData((previous) => ({
      ...previous,
      [event.target.name]: event.target.value,
    }));
  }

  function add(task) {
    const newTask = { 
      ...task, 
      id: uuidv4(), 
      isComplete: false 
    };
    setTaskList((previous) => [...previous, newTask]);
    setFormData({ title: "", desc: "" });
  }

  function deleteTask(id) {
    const newList = taskList.filter((t) => t.id !== id);
    setTaskList(newList);
  }

  function complete(id) {
    const taskIndex = taskList.findIndex((task) => task.id === id);
    if (taskIndex !== -1) {
      const updatedTaskList = [...taskList];
      updatedTaskList[taskIndex] = {
        ...updatedTaskList[taskIndex],
        isComplete: true
      };
      setTaskList(updatedTaskList);
    }
  }

  const todoTasks = taskList.filter(task => task.isComplete === false);
  const completedTasks = taskList.filter(task => task.isComplete === true);
  
  const findTaskById = (id) => {
    return taskList.find(task => task.id === id);
  };

  return (
    <>
      <form>
        <input
          type="text"
          name="title"
          placeholder="Enter task"
          onChange={handleChange}
          value={formData.title}
        />
        <input
          type="text"
          name="desc"
          placeholder="Enter task description"
          onChange={handleChange}
          value={formData.desc}
        />
        <button type="button" onClick={() => add(formData)}>
          <Plus color="green" size={iconSize} /> Ajouter
        </button>
      </form>

      <div>
        <h2>To do ({todoTasks.length})</h2>
        <ul>
          {todoTasks.map((task) => (
            <li key={task.id}>
              <p>
                <strong>{task.title}</strong>
              </p>
              <p>{task.desc}</p>
              <div style={{ display: "flex", gap: "10px" }}>
                <button onClick={() => deleteTask(task.id)}>
                  <Trash color="red" size={iconSize} />
                  Delete
                </button>
                <button onClick={() => complete(task.id)}>
                  <CheckCircle color="green" size={iconSize} />
                  Complete
                </button>
              </div>
            </li>
          ))}
        </ul>
        {todoTasks.length === 0 && (
          <p style={{ color: "#666", fontStyle: "italic" }}>
            Aucune tâche à faire
          </p>
        )}
      </div>

      <div>
        <h2>Completed ({completedTasks.length})</h2>
        <ul>
          {completedTasks.map((task) => (
            <li key={task.id} style={{ opacity: 0.7 }}>
              <p>
                <strong>{task.title}</strong>
              </p>
              <p>{task.desc}</p>
              <p style={{ color: "green", fontSize: "0.9em" }}>
                ✓ Complétée
              </p>
              <button onClick={() => deleteTask(task.id)}>
                <Trash color="red" size={iconSize} />
                Delete
              </button>
            </li>
          ))}
        </ul>
        {completedTasks.length === 0 && (
          <p style={{ color: "#666", fontStyle: "italic" }}>
            Aucune tâche complétée
          </p>
        )}
      </div>

      {taskList.length > 0 && (
        <div style={{ marginTop: "20px", fontSize: "0.9em", color: "#666" }}>
          <h3>Démonstration de find :</h3>
          <p>
            Première tâche trouvée : {
              findTaskById(taskList[0]?.id)?.title || "Aucune"
            }
          </p>
        </div>
      )}
    </>
  );
}

export default App;