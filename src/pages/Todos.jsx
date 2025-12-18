import { useEffect, useState } from "react";
import "./Pages.css";

const Todos = () => {
  const [todos, setTodos] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch todos");
        }
        return res.json();
      })
      .then((data) => {
        console.log("API DATA:", data); // 👈 CHECK THIS
        setTodos(data.slice(0, 10));
      })
      .catch((err) => {
        console.error(err);
        setError("Unable to load todos");
      });
  }, []);

  if (error) {
    return <h2>{error}</h2>;
  }

  return (
    <div className="page">
      <h1>Todos</h1>

      <div className="todo-grid">
        {todos.map((todo) => (
          <div key={todo.id} className="todo-card">
            <h3>{todo.title}</h3>
            <p className={todo.completed ? "completed" : "pending"}>
              {todo.completed ? "Completed" : "Not Completed"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Todos;
