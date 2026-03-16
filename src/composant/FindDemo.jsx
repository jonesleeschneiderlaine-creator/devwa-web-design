import "./FindDemo.css";

function FindDemo({ taskList, findTaskById }) {
  if (taskList.length === 0) return null;

  return (
    <div className="demo-container">
      <h3> Démonstration de find</h3>
      <p>
        Première tâche trouvée : 
        <span className="demo-result">
          {findTaskById(taskList[0]?.id)?.title || "Aucune"}
        </span>
      </p>
    </div>
  );
}

export default FindDemo;