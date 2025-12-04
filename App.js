import React, { useState } from "react";
import './App.css';

function App() {
  const [tasks, setTasks]=useState([]);
  const [text, setText]=useState("");

  const addTask = (e) => {
    e.preventDefault();
    if (text.trim() === "") return;

    const newTask = {
      id: Date.now(),
      text: text,
      completed: false,
    };

    setTasks([newTask, ...tasks]);
    setText("");
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };
  

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return(
      <div className="container">
      <h1>Simple To-Do App</h1>

      {/* Add Task Form */}
      <form onSubmit={addTask} className="form">
        <input
          type="text"
          placeholder="Enter a new task"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>

      {/* Task List */}
      <ul>
        {tasks.map((task) => (
          <li key={task.id} className={task.completed ? "completed" : ""}>
            <span onClick={() => toggleTask(task.id)}>{task.text}</span>

            <button className="delete" onClick={() => deleteTask(task.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
