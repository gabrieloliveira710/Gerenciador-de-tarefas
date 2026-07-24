import { Check, ChevronRightIcon, TrashIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Button from "./Button";

function Tasks({ tasks, onTaskClick, deleteTask }) {
  const navBar = useNavigate();
  function onClickSeeDetails(task) {
    const query = new URLSearchParams();
    query.set("title", task.title);
    query.set("descripition", task.descripition);
    navBar(`/details?${query.toString()}`);
  }

  return (
    <ul className="space-y-4 p-6 bg-slate-500 shadow rounded-md">
      {tasks.map((task) => (
        <li key={task.id} className="flex gap-2">
          <button
            className={`flex items-center justify-between gap-2 p-2 rounded-md text-slate-700 bg-slate-300 w-full text-left ${task.isCompleted && "line-through"}`}
            onClick={() => onTaskClick(task.id)}
          >
            {task.title}
            {task.isCompleted && <Check />}
          </button>
          <Button onClick={() => onClickSeeDetails(task)}>
            <ChevronRightIcon />
          </Button>
          <Button onClick={() => deleteTask(task.id)}>
            <TrashIcon />
          </Button>
        </li>
      ))}
    </ul>
  );
}

export default Tasks;
