import { useState, createContext } from "react";

export const TaskContext = createContext({})

export function TaskProvider({children}) {

    const [tasks, setTasks] = useState([])
    
    function addTask(task) {
        const newTask = {
            ...task,
            id: Date.now(),
            check: false
        }
        setTasks([...tasks, newTask])
    }

    function checkTask(id) {
        const newTasks = tasks.map(task => {
            if (task.id === id) {
                return {...task, check: !task.check}
            }
            return task
        })
        setTasks(newTasks)
    }

    function removeTask(id) {
        const newTasks = tasks.filter(task => task.id !== id)
        setTasks(newTasks)
    }

    return (
        <TaskContext.Provider value={{tasks, addTask, checkTask, removeTask}}>
            {children}
        </TaskContext.Provider>
    )
}