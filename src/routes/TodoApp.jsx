import { useRef, useState } from "react"

const TodoApp = () => {
    const [tasks, setTasks] = useState([]);
    const inputRef = useRef();
    const [errorMessage, setErrorMessage] = useState("");

    const addTask = () => {
        const value = inputRef.current.value;

        if (value.length === 0) {
            setErrorMessage("Input cannot be empty");
            return
        }

        const newTask = {
            id: tasks.length + 1,
            title: value,
            date: new Date().toUTCString()
        }

        const mergeTasks = [newTask].concat(tasks);

        setTasks(mergeTasks);


        inputRef.current.value = "";
        setErrorMessage("");
    }

    const deleteTask = (taskId) => {
        const updatedTasks = tasks.filter((task) => {
            if (task.id !== taskId) {
                return true
            } else {
                return false;
            }
        });

        setTasks(updatedTasks);
    }

    return (
        <main className="p-6">

            {/* input button */}
            <section className="flex gap-6 mb-6">
                <input ref={inputRef} type="text" className="border p-4 rounded-md w-1/2" />
                <button className="p-4 rounded-md bg-blue-500" onClick={addTask}>Add task</button>
            </section>

            {errorMessage.length !== 0 && <p className="text-red-500">{errorMessage}</p>}

            {/* conditional fallback message */}
            {tasks.length === 0 && <h1 className="text-2xl text-center">Task is empty</h1>}

            {tasks.length !== 0 && <table className="w-full bg-gray-200 rounded-lg text-left">
                <thead>
                    <tr className=" *:!p-4">
                        <th>S/N</th>
                        <th>Title</th>
                        <th>Date</th>
                    </tr>
                </thead>

                {/* displaying the tasks */}
                <tbody>
                    {tasks.map((task, index) => {
                        return (
                            <tr className="*:p-4" key={task.id}>
                                <td>{index + 1}</td>
                                <td>{task.title}</td>
                                <td>{task.date}</td>
                                <td>
                                    <button onClick={() => { deleteTask(task.id) }} className="bg-red-500 px-2 rounded-md">Delete</button>
                                </td>
                            </tr>
                        )
                    })}
                </tbody>


            </table>}

        </main>
    )
}

export default TodoApp;