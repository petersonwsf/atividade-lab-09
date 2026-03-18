import { TaskItem } from '../TaskItem/TaskItem'
import styles from './TaskList.module.css'
import { useContext, useEffect, useState } from 'react'
import { TaskContext } from '../../context/TaskContext'

export function TaskList() {

    const { tasks } = useContext(TaskContext)
    const [showCheckedTasks, setShowCheckedTasks] = useState(false)
    
    return (
        <div>
            <h2>Minha lista de tarefas</h2>
            <button onClick={() => setShowCheckedTasks(!showCheckedTasks)}>{showCheckedTasks ? 'Mostrar todas' : 'Mostrar concluídas'}</button>
            <ul className={styles.taskList}>
                {tasks.length > 0 ? ( showCheckedTasks ? 
                    tasks.filter(task => task.check).map((task, index) => <TaskItem key={index} task={task}/>) :
                    tasks.map((task, index) => <TaskItem key={index} task={task}/>)
                 ) : 
                    <p>Não há tarefas cadastradas</p>
                }
            </ul>
        </div>
    )
}