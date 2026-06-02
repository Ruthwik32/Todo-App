import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState(() => {
  const savedTodos = localStorage.getItem("todos");
  return savedTodos ? JSON.parse(savedTodos) : [];
});

  const addTask = () => {
    if (task.trim() === "") return;

    setTodos([
      ...todos,
      {
        id: Date.now(),
        text: task,
        completed: false,
      },
    ]);

    setTask("");
  };

  const deleteTask = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };
  const toggleTask = (id) => {
  setTodos(
    todos.map((todo) =>
      todo.id === id
        ? { ...todo, completed: !todo.completed }
        : todo
    )
  );
};
useEffect(() => {
  localStorage.setItem("todos", JSON.stringify(todos));
}, [todos]);

  return (
    <div className="app">
      <div className="container">
      <h1>Todo Application</h1>
      <h3>Total Tasks: {todos.length}</h3>

      <input
        type="text"
        placeholder="Enter Task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button onClick={addTask}>Add Task</button>

      {todos.length === 0 ? (
  <p>No Tasks Available</p>
) : (
  todos.map((todo) => (
    <div key={todo.id} className="todo-card">
      <span
        className={todo.completed ? "completed" : ""}
        onClick={() => toggleTask(todo.id)}
      >
        {todo.text}
      </span>

      <button
        className="delete-btn"
        onClick={() => deleteTask(todo.id)}
      >
        Delete
      </button>
    </div>
  ))
)}
    </div>
    </div>
  );
}

export default App;