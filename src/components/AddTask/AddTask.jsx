import { useContext, useState } from "react"
import { TaskContext } from "../../context/TaskContext"
import styles from './AddTask.module.css'

export function AddTask() {

    const { addTask } = useContext(TaskContext)
    const [task, setTask] = useState({})

    function submit(e) {
        if (!task) return
        e.preventDefault()
        addTask(task)
    }

    return (
        <form onSubmit={submit} className={styles.addTask}>
            <h2>Adicionar task</h2>
            <label htmlFor="nome">Nome da tarefa</label>
            <input type="text" name="nome" id="nome" onChange={(e) => setTask({...task, nome: e.target.value})} />
            <button type="submit">Adicionar</button>
        </form>
    )
}