import { useState } from "react";

export default function TodoList1() {
  const [todos, setTodos] = useState(["Learn React", "Practice Hooks"]);

  function addTodo() {
    setTodos(prev => [...prev, "New Task"]);
  }
  
  // just to understand the concept of map.
//array.map((element, index, array) => {
  // return something
// })

  return (
    <div>
      <h3>My Todos:</h3>
      <ul>
        {todos.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
      <button onClick={addTodo}>Add Todo</button>
    </div>
  );
}
