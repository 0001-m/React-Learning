import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

export default function App() {
  const [todos, setTodos] = useState([
    {
      title: " go to gym",
      description: "hit the gym regularly",
      done: false,
    },
  ]);

  function addTodo() {
    let newArray = [];
    for (let i = 0; i < todos.length; i++) {
      newArray.push(todos[i]);
    }
    newArray.push({
      title: document.getElementById("title").value,
      description: document.getElementById("description").value,
      done: true,
    });
    setTodos(newArray);
  }

  return (
    <>
      <div>
        <input id="title" type="text" placeholder="Title"></input>
        <input id="description" type="text" placeholder="Description"></input>
        <br />
        <button onClick={addTodo}>Add todo</button>
        <br />

        {todos.map((todo) => (
          <Todo
            title={todo.title}
            description={todo.description}
            done={todo.done}
          />
        ))}
      </div>
    </>
  );
}

function Todo(props) {
  return (
    <div>
      <h1>{props.title}</h1>
      <h1>{props.description}</h1>
      <h1>{props.done ? "Task is done" : "Task is not done"}</h1>
    </div>
  );
}
