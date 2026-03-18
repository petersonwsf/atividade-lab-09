import { useContext } from 'react'
import styles from './Header.module.css'
import { TaskContext } from '../../context/TaskContext'

export function Header() {

    const { tasks } = useContext(TaskContext)

    const tarefasConcluidas = tasks.filter(task => task.check)

    return (
        <header className={styles.header}>
            <h1>To Do List</h1>
            <div className={styles.infos}>
                <p>Quantidade de tarefas: {tasks.length}</p>
                <p>Tarefas concluídas: {tarefasConcluidas.length}</p>
            </div>
        </header>
    )
}