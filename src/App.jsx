import { useState } from "react";
import TaskForm from "./composant/TaskForm";
import TaskList from "./composant/TaskList";
import CompletedList from "./composant/CompletedList";
import FindDemo from "./composant/FindDemo";
import "./App.css";

function App() {
  const [taskList, setTaskList] = useState([]);

  const addTask = (task) => {
    setTaskList((previous) => [...previous, task]);
  };

  const deleteTask = (id) => {
    const newList = taskList.filter((t) => t.id !== id);
    setTaskList(newList);
  };

  const completeTask = (id) => {
    const taskIndex = taskList.findIndex((task) => task.id === id);
    if (taskIndex !== -1) {
      const updatedTaskList = [...taskList];
      updatedTaskList[taskIndex] = {
        ...updatedTaskList[taskIndex],
        isComplete: true
      };
      setTaskList(updatedTaskList);
    }
  };

  const todoTasks = taskList.filter(task => task.isComplete === false);
  const completedTasks = taskList.filter(task => task.isComplete === true);
  
  const findTaskById = (id) => {
    return taskList.find(task => task.id === id);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1> Gestionnaire de Tâches</h1>
      </header>
      
      <main className="main-content">
        <TaskForm onAddTask={addTask} />
        
        <div className="tasks-container">
          <TaskList 
            tasks={todoTasks} 
            onDelete={deleteTask} 
            onComplete={completeTask} 
          />
          
          <CompletedList 
            tasks={completedTasks} 
            onDelete={deleteTask} 
          />
        </div>

        <FindDemo 
          taskList={taskList} 
          findTaskById={findTaskById} 
        />
      </main>
    </div>
  );
}

export default App;