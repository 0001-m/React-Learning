import { useState } from "react";

function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  function add() {
    if (!input.trim()) return;

    const newTodo = {
      text: input,
      completed: false,
    };

    setTodos([...todos, newTodo]);
    setInput("");
  }

  function deleteTodos(index) {
    const newTodos = todos.filter((_, i) => i !== index);
    setTodos(newTodos);
  }

  function completeTodo(index) {
    const newTodos = todos.map((todo, i) => {
      if (i === index) {
        console.log("before: ", todo.completed);
        const updatedTodo = {
          ...todo,
          completed: !todo.completed,
        };
      console.log("after: ", updatedTodo.completed);
      return updatedTodo;

      }
      return todo;
    });
    setTodos(newTodos);
  }

  return (
    <div>
      <div>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
        ></textarea>
        <button onClick={add}> Add todo </button>
        <div>
          {todos.map((t, index) => (
            <p
              style={{ textDecoration: t.completed ? "line-through" : "none" }}
              key={index}
            >
              {t.text}
              <button onClick={() => deleteTodos(index)}>delete </button>
              <button onClick={() => completeTodo(index)}>Completed</button>
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
