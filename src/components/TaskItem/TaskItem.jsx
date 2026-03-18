import styles from './TaskItem.module.css'
import { TaskContext } from '../../context/TaskContext'
import { useContext, useState } from 'react'

export function TaskItem({task}) {

    const {checkTask, removeTask} = useContext(TaskContext)

    return (
        <li className={styles.taskItem}>
            <p>{task.nome}</p>
            <div style={{display: 'flex', gap: '.5em'}}>
                <button className={task.check ? styles.task_checked : styles.task_unchecked} onClick={() => checkTask(task.id)}>
                    {task.check ? 'Concluída' : 'Pendente'}
                </button>
                <button className={styles.remove_task} onClick={() => removeTask(task.id)}>
                    Deletar
                </button>
            </div>
        </li>
    )
}