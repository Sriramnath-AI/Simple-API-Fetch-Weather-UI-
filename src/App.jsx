
import { useState } from 'react'

function App() {
  const [todos, setTodos] = useState([])
  const [text, setText] = useState('')


  const addTodo = (e) => {
    e.preventDefault()
    const value = text.trim()
    if (!value) return
    const newTodo = { id: Date.now(), text: value }
    setTodos(prev => [newTodo, ...prev])
    setText('')
  }

  const deleteTodo = (id) => {
    setTodos(prev => prev.filter(t => t.id !== id))
  }

  return (
    <div className="app-container todo-container">
      <header className="todo-header">
        <h1>React Day 8 Project</h1>
        <p className="muted">Simple Todo App — learn React state with hooks</p>
      </header>

      <main>
        <form onSubmit={addTodo} className="todo-form">
          <input
            className="todo-input"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Add a todo (e.g., Learn React)"
            aria-label="Todo input"
          />
          <button type="submit" className="btn btn-primary">Add</button>
        </form>

        <ul className="todo-list">
          {todos.length === 0 ? (
            <p className="todo-empty">No todos yet. Add one above.</p>
          ) : (
            todos.map((todo) => (
              <li key={todo.id} className="todo-item">
                <p className="todo-text">{todo.text}</p>
                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="btn btn-delete"
                  aria-label={`Delete ${todo.text}`}
                >
                  Delete
                </button>
              </li>
            ))
          )}
        </ul>
      </main>
    </div>
  )
}

export default App
