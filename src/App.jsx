
import { useState } from 'react'

function App() {
  const [todos, setTodos] = useState([])
  const [text, setText] = useState('')

  const styles = {
    container: { maxWidth: 600, margin: '48px auto', padding: '0 16px', fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial' },
    header: { textAlign: 'center', marginBottom: 24 },
    form: { display: 'flex', gap: 8, marginBottom: 16 },
    input: { flex: 1, padding: 8, fontSize: 16, borderRadius: 4, border: '1px solid #d1d5db' },
    button: { padding: '8px 12px', fontSize: 16, borderRadius: 4, border: '1px solid #3b82f6', background: '#3b82f6', color: '#fff', cursor: 'pointer' },
    list: { listStyle: 'none', padding: 0, margin: 0 },
    item: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 12px', border: '1px solid #e5e7eb', borderRadius: 6, marginBottom: 8, background: '#fff' },
    todoText: { margin: 0 },
    deleteBtn: { border: 'none', background: 'transparent', color: '#ef4444', cursor: 'pointer', fontSize: 14 }
  }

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
    <div style={styles.container}>
      <header style={styles.header}>
        <h1>React Day 8 Project</h1>
        <p>Simple Todo App — learn React state with hooks</p>
      </header>

      <main>
        <form onSubmit={addTodo} style={styles.form}>
          <input
            style={styles.input}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Add a todo (e.g., Learn React)"
            aria-label="Todo input"
          />
          <button type="submit" style={styles.button}>Add</button>
        </form>

        <ul style={styles.list}>
          {todos.length === 0 ? (
            <p>No todos yet. Add one above.</p>
          ) : (
            todos.map((todo) => (
              <li key={todo.id} style={styles.item}>
                <p style={styles.todoText}>{todo.text}</p>
                <button
                  onClick={() => deleteTodo(todo.id)}
                  style={styles.deleteBtn}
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
