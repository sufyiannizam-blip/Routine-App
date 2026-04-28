import React from "react";

function TaskList({ tasks, deleteTask, toggleTask }) {
  return (
    <div className="taskList">
      {tasks.map((task, index) => (
        <div key={index} className={`task ${task.done ? "done" : ""}`}>
          <span onClick={() => toggleTask(index)}>{task.text}</span>
          <button onClick={() => deleteTask(index)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default TaskList;