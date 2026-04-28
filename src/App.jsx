import React, { useState, useEffect } from "react";
import Navbar from "./components//navber/Nevbar";
import TaskInput from "./components//taskInput/TaskInput";
import TaskList from "./components//taskLis/TaskLis";
import "./app.css";

function App() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("tasks"));
    if (saved) setTasks(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (task) => {
    setTasks([...tasks, task]);
  };

  const deleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  const toggleTask = (index) => {
    const newTasks = [...tasks];
    newTasks[index].done = !newTasks[index].done;
    setTasks(newTasks);
  };

  return (
    <div>
      <Navbar />
      <div className="container">
        <h1>Daily Routine Planner</h1>
        <TaskInput addTask={addTask} />
        <TaskList tasks={tasks} deleteTask={deleteTask} toggleTask={toggleTask} />
      </div>
    </div>
  );
}

export default App;