import { useState } from "react"
import './toDoList.css'

function ToDoList() {
    const [tasks, setTasks] = useState([
        { id: 1, value: 'biba', done: false, editing: false },
        { id: 2, value: 'bobaDone', done: true, editing: false }

    ])
    const [newTask, setNewTask] = useState('')

    function handleInputChange(e) {
        setNewTask(e.target.value)
    }

    function addTask() {
        if (!newTask.trim()) return

        setTasks(prev => [
            ...prev,
            {
                id: Date.now(),
                value: newTask,
                done: false,
                editing: false
            }
        ])
        setNewTask('')
    }

    function deleteTask(id) {
        setTasks(prev => prev.filter(task => task.id !== id))
    }

    function moveTaskUp(index) {
        if (index === 0) return

        setTasks(prev => {
            const updated = [...prev]
                ;[updated[index - 1], updated[index]] =
                    [updated[index], updated[index - 1]]
            return updated
        })
    }

    function moveTaskDown(index) {
        setTasks(prev => {
            if (index === prev.length - 1) return prev

            const updated = [...prev]
                ;[updated[index + 1], updated[index]] =
                    [updated[index], updated[index + 1]]
            return updated
        })
    }

    function makeTaskDone(id) {
        setTasks(prev =>
            prev.map(task =>
                task.id === id
                    ? { ...task, done: true }
                    : task
            )
        )
    }
    function removeTasks(id) {
        setTasks(prev =>
            prev.map(task =>
                task.id === id
                    ? { ...task, done: false }
                    : task
            )
        )
    }
    function startEditing(id) {
        setTasks(prev =>
            prev.map(task =>
                task.id === id
                    ? { ...task, editing: true }
                    : task
            )
        )
    }

    function changeTaskValue(id, newValue) {
        setTasks(prev =>
            prev.map(task =>
                task.id === id
                    ? { ...task, value: newValue }
                    : task
            )
        )
    }

    function finishEditing(id) {
        setTasks(prev =>
            prev.map(task =>
                task.id === id
                    ? { ...task, editing: false }
                    : task
            )
        )
    }

    return (
        <div className="to-do-list">
            <h1>To-Do-List</h1>

            <input
                type="text"
                placeholder="Enter a task..."
                value={newTask}
                onChange={handleInputChange}
            />

            <button
                className="add-button"
                onClick={addTask}>Add</button>

            <ol>
                {tasks
                    .filter(task => !task.done)
                    .map((task, index) => (
                        <li key={task.id}>

                            {task.editing ? (
                                <input
                                    className="change-input"
                                    value={task.value}
                                    onChange={e => changeTaskValue(task.id, e.target.value)}
                                    onBlur={() => finishEditing(task.id)}
                                    onKeyDown={e => {
                                        if (e.key === 'Enter') finishEditing(task.id)
                                    }}
                                    autoFocus
                                />
                            ) : (
                                <>
                                    <span
                                        className="text"
                                        onClick={() => startEditing(task.id)}
                                        style={{ cursor: 'pointer' }}
                                    >
                                        {task.value}
                                    </span>

                                    <button
                                        className="delete-button"
                                        onClick={() => deleteTask(task.id)}>
                                        Delete
                                    </button>
                                    <button
                                        className="move-button"
                                        onClick={() => moveTaskUp(index)}>
                                        Up
                                    </button>
                                    <button
                                        className="move-button"
                                        onClick={() => moveTaskDown(index)}>
                                        Down
                                    </button>
                                    <button
                                        className="done-button"
                                        onClick={() => makeTaskDone(task.id)} >
                                        DONE
                                    </button>
                                </>
                            )}
                        </li>
                    ))}

            </ol>
            <h1>Completed tasks</h1>
            <ol>
                {tasks
                    .filter(task => task.done)
                    .map((task, index) => (
                        <li key={task.id}>
                            <span className="text">{task.value}</span>

                            <button
                                className="delete-button"
                                onClick={() => deleteTask(task.id)}>
                                Delete
                            </button>
                            <button
                                className="remove-button"
                                onClick={() => removeTasks(task.id)}>
                                Remove
                            </button>
                        </li>
                    ))}

            </ol>
        </div>
    )
}


export default ToDoList