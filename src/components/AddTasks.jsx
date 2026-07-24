import InputTasks from "./InputTaks";

function AddTask({ title, descripition, addTask, setTitle, setDescripition }) {
  return (
    <div className="space-y-3 p-6 bg-slate-500 shadow rounded-md">
      <InputTasks
        type="text"
        placeholder="Título da tarefa"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />
      <InputTasks
        type="text"
        placeholder="Descrição da tarefa"
        value={descripition}
        onChange={(event) => setDescripition(event.target.value)}
      />
      <button
        onClick={() => addTask()}
        className="bg-slate-300 text-slate-700 p-2 rounded-md w-full font-medium  "
      >
        Adicionar
      </button>
    </div>
  );
}

export default AddTask;
