import { useState } from 'react'

export default function TodoList() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Buy milk' },
    { id: 2, text: 'Walk the dog' },
  ])
  const [input, setInput] = useState('')

  function addTodo(e) {
    e.preventDefault()
    if (!input.trim()) return
    const newTodo = { id: Date.now(), text: input.trim() } // quick unique id
    setTodos(t => [newTodo, ...t])
    setInput('')
  }

  function removeTodo(id) {
    setTodos(t => t.filter(x => x.id !== id))
  }

  return (
    <div>
      <h4>Todo List</h4>
      <form onSubmit={addTodo}>
        <input value={input} onChange={e => setInput(e.target.value)} placeholder="New todo" />
        <button type="submit">Add</button>
      </form>

      <ul>
        {todos.map(todo => (
          <li key={todo.id} style={{ display:'flex', gap:10, alignItems:'center' }}>
            <span>{todo.text}</span>
            <button onClick={() => removeTodo(todo.id)}>Remove</button>
          </li>
        ))}
      </ul>
    </div>
  )
}
