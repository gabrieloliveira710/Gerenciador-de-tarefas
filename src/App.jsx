import { useEffect, useState } from "react";
import AddTasks from "./components/AddTasks";
import Tasks from "./components/tasks";
import Title from "./components/Title";

function App() {
  const [tasks, setTasks] = useState(
    JSON.parse(localStorage.getItem("tasks")) || [],
  );

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  /* useEffect(() => {
    const fetchTaks = async () => {
      const res = await fetch(
        "https://jsonplaceholder.typicode.com/todos?_limit=10",
      );
      const data = await res.json();

      setTasks(data);
    };

    fetchTaks();
  }, []);*/

  const [title, setTitle] = useState("");
  const [descripition, setDescripition] = useState("");

  function onTaskClick(TaskId) {
    const newTasks = tasks.map((task) => {
      if (task.id === TaskId) {
        return { ...task, isCompleted: !task.isCompleted };
      }

      return task;
    });
    setTasks(newTasks);
  }

  function deleteTask(TaskId) {
    const newTasks = tasks.filter((task) => task.id !== TaskId);
    setTasks(newTasks);
  }

  function addTask() {
    if (!title) return;

    const newTask = {
      id: Date.now(),
      title,
      descripition,
      isCompleted: false,
    };

    setTasks([...tasks, newTask]);

    setTitle("");
    setDescripition("");
  }
  return (
    <div className="w-screnn h-screen space-y-4 flex justify-center p-6 bg-slate-800">
      <div className="space-y-4">
        <Title>Gerenciador de Tarefas</Title>
        <section>
          <AddTasks
            title={title}
            descripition={descripition}
            setTitle={setTitle}
            setDescripition={setDescripition}
            addTask={addTask}
          />
        </section>
        <section>
          <Tasks
            tasks={tasks}
            deleteTask={deleteTask}
            onTaskClick={onTaskClick}
          />
        </section>
      </div>
    </div>
  );
}

export default App;
