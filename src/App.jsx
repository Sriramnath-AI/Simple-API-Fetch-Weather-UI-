
import { useState, useEffect } from 'react'

function App() {
  const [todos, setTodos] = useState(() => {
    try { return JSON.parse(localStorage.getItem('todos') || '[]') } catch { return [] }
  })
  const [text, setText] = useState('')
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  const addTodo = (e) => {
    e.preventDefault()
    const value = text.trim()
    if (!value) return
    const newTodo = { id: Date.now(), text: value, completed: false }
    setTodos(prev => [newTodo, ...prev])
    setText('')
  }

  const toggleComplete = (id) => {
    setTodos(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t))
  }

  const deleteTodo = (id) => {
    setTodos(prev => prev.filter(t => t.id !== id))
  }

  const clearCompleted = () => setTodos(prev => prev.filter(t => !t.completed))

  const remaining = todos.filter(t => !t.completed).length
  const completedCount = todos.length - remaining

  const filtered = todos.filter(t => filter === 'all' ? true : filter === 'active' ? !t.completed : t.completed)

  return (
    <div className="app-container todo-container">
      <header className="todo-header">
        <h1>Todo App</h1>
        <p className="muted">Manage tasks — simple, fast and pleasant</p>
      </header>

      <main>
        <form onSubmit={addTodo} className="todo-form">
          <input
            className="todo-input"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Add a new task..."
            aria-label="Todo input"
          />
          <button type="submit" className="btn btn-primary" disabled={!text.trim()}>Add</button>
        </form>

        <ul className="todo-list">
          {filtered.length === 0 ? (
            <p className="todo-empty">No todos — add one above.</p>
          ) : (
            filtered.map((todo) => (
              <li key={todo.id} className="todo-item">
                <button
                  onClick={() => toggleComplete(todo.id)}
                  className={`btn btn-check ${todo.completed ? 'checked' : ''}`}
                  aria-label={`Mark ${todo.text} ${todo.completed ? 'incomplete' : 'complete'}`}
                >
                  {todo.completed ? (
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M5 12l4 4L19 6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="12" cy="12" r="8" stroke="#9CA3AF" strokeWidth="1.5"/>
                    </svg>
                  )}
                </button>

                <p className={`todo-text ${todo.completed ? 'completed' : ''}`}>{todo.text}</p>

                <div className="item-actions">
                  <button
                    onClick={() => deleteTodo(todo.id)}
                    className="btn btn-delete"
                    aria-label={`Delete ${todo.text}`}
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))
          )}
        </ul>

        <footer className="todo-footer">
          <span>{remaining} items left</span>

          <div className="filters">
            <button className={`btn filter ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>All</button>
            <button className={`btn filter ${filter === 'active' ? 'active' : ''}`} onClick={() => setFilter('active')}>Active</button>
            <button className={`btn filter ${filter === 'completed' ? 'active' : ''}`} onClick={() => setFilter('completed')}>Completed</button>
          </div>

          <div>
            {completedCount > 0 && (
              <button className="btn btn-clear" onClick={clearCompleted}>Clear completed</button>
            )}
          </div>
        </footer>
      </main>
    </div>
  )
}

export default App
