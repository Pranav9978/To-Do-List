import { useEffect, useState } from "react";
import "./App.css";

export default function App() {
  const [task, setTask] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [tasks, setTasks] = useState(
    JSON.parse(localStorage.getItem("tasks")) || []
  );
  const [dark, setDark] = useState(
    JSON.parse(localStorage.getItem("darkMode")) || false
  );

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(dark));
  }, [dark]);

  const addTask = () => {
    if (!task.trim()) return;
    setTasks([
      ...tasks,
      { text: task, completed: false, priority }
    ]);
    setTask("");
  };

  const toggleTask = (i) => {
    const updated = [...tasks];
    updated[i].completed = !updated[i].completed;
    setTasks(updated);
  };

  const deleteTask = (i) => {
    setTasks(tasks.filter((_, index) => index !== i));
  };

  const completed = tasks.filter(t => t.completed).length;

  return (
    <div className={dark ? "app dark" : "app"}>
      <header>
        <h1>📝 To-Do List</h1>
        <button className="mode" onClick={() => setDark(!dark)}>
          {dark ? "☀ Light" : "🌙 Dark"}
        </button>
      </header>

      <div className="input-box">
        <input
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Add a task..."
        />

        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>

        <button onClick={addTask}>Add</button>
      </div>

      <div className="counter">
        Total: {tasks.length} | Completed: {completed} | Pending: {tasks.length - completed}
      </div>

      <ul>
        {tasks.map((t, i) => (
          <li key={i} className={`${t.completed ? "done" : ""} ${t.priority.toLowerCase()}`}>
            <span onClick={() => toggleTask(i)}>
              {t.text} <small>({t.priority})</small>
            </span>
            <button onClick={() => deleteTask(i)}>❌</button>
          </li>
        ))}
      </ul>

     <footer>
  Developed by{" "}
  <a
    href="https://pranav-portfolio-theta.vercel.app/"
    target="_blank"
    rel="noopener noreferrer"
  >
    <b>Pranav Khegade</b>
  </a>
</footer>

    </div>
  );
}
