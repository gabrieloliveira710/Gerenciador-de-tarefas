import { ChevronLeftIcon } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";
import Title from "../components/Title";

function TaskPage() {
  const navBar = useNavigate();
  const [searchParams] = useSearchParams();
  const title = searchParams.get("title");
  const descripition = searchParams.get("descripition");

  function toGoBack() {
    navBar(-1);
  }

  return (
    <div className="w-screen h-screen bg-slate-800 flex justify-center p-6">
      <div className="w-[500px] space-y-4">
        <div className="flex justify-center relative mb-6">
          <button
            onClick={toGoBack}
            className="absolute left-0 top-0 bottom-0 text-slate-300"
          >
            <ChevronLeftIcon />
          </button>
          <Title>Detalhes da tarefa</Title>
        </div>

        <div className="bg-slate-400 p-4 rounded-md">
          <h2 className="text-xl font-bold text-slate-800">{title}</h2>
          <p className=" text-slate-700">{descripition}</p>
        </div>
      </div>
    </div>
  );
}

export default TaskPage;
