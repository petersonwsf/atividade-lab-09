import { useState } from 'react'
import './App.css'
import { TaskList } from './components/TaskList/TaskList'
import { AddTask } from './components/AddTask/AddTask'
import { Header } from './components/Header/Header'
function App() {

  const [showForm, setShowForm] = useState(false)

  return (
      <main>
        <Header />
        <TaskList/>
        <button onClick={() => setShowForm(!showForm)}>Adicionar task</button>
        {showForm && (
          <AddTask />
        )}
      </main>
  )
}

export default App
