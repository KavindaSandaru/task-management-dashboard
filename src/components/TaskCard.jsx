import {
  FiCalendar,
  FiCheckCircle,
  FiCode,
  FiEdit2,
  FiFlag,
  FiRotateCcw,
  FiTrash2,
} from "react-icons/fi";

const priorityStyles = {
  High: "bg-red-500/20 text-red-300 border-red-500/30",
  Medium: "bg-amber-500/20 text-amber-300 border-amber-500/30",
  Low: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
};

const statusStyles = {
  Todo: "bg-slate-700/50 text-slate-200 border-slate-600",
  "In Progress": "bg-blue-500/20 text-blue-300 border-blue-500/30",
  Completed: "bg-green-500/20 text-green-300 border-green-500/30",
};

const formatDueDate = (dueDate) => {
  if (!dueDate) {
    return "No due date";
  }

  const [year, month, day] = dueDate.split("-");
  const date = new Date(Number(year), Number(month) - 1, Number(day));

  return date.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

function TaskCard({
  task,
  toggleComplete,
  deleteTask,
  onSelect,
  onEdit,
}) {
  const priorityClass =
    priorityStyles[task.priority] || priorityStyles.Medium;
  const statusClass =
    statusStyles[task.status] ||
    (task.completed ? statusStyles.Completed : statusStyles.Todo);

  const handleAction = (event, action) => {
    event.stopPropagation();
    action();
  };

  return (
    <article
      onClick={() => onSelect(task)}
      className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-blue-500 transition cursor-pointer"
    >
      <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6">
        <div className="flex flex-col sm:flex-row sm:items-start gap-5 min-w-0">
          <div className="w-16 h-16 rounded-full bg-purple-900/40 flex items-center justify-center flex-shrink-0">
            <FiCode className="text-purple-400 text-3xl" />
          </div>

          <div className="min-w-0">
            <h2 className="text-2xl font-semibold text-white break-words">
              {task.title}
            </h2>

            <p className="text-slate-400 mt-2 break-words">
              {task.description || "No description added."}
            </p>

            <div className="flex flex-wrap items-center gap-3 mt-4">
              <span
                className={`px-3 py-1 rounded-full text-sm border ${statusClass}`}
              >
                {task.status ||
                  (task.completed ? "Completed" : "Todo")}
              </span>

              <span
                className={`px-3 py-1 rounded-full text-sm border inline-flex items-center gap-2 ${priorityClass}`}
              >
                <FiFlag />
                {task.priority || "Medium"}
              </span>

              <span className="inline-flex items-center gap-2 text-slate-400 text-sm">
                <FiCalendar />
                {formatDueDate(task.dueDate)}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 xl:justify-end">
          <button
            onClick={(event) =>
              handleAction(event, () => toggleComplete(task))
            }
            className={`px-4 py-2 rounded-xl border inline-flex items-center gap-2 ${
              task.completed
                ? "border-yellow-500/20 text-yellow-300 hover:bg-yellow-500/10"
                : "border-green-500/20 text-green-300 hover:bg-green-500/10"
            }`}
          >
            {task.completed ? <FiRotateCcw /> : <FiCheckCircle />}
            {task.completed ? "Undo" : "Complete"}
          </button>

          <button
            onClick={(event) =>
              handleAction(event, () => onEdit(task))
            }
            className="px-4 py-2 rounded-xl border border-blue-500/20 text-blue-300 hover:bg-blue-500/10 inline-flex items-center gap-2"
          >
            <FiEdit2 />
            Edit
          </button>

          <button
            onClick={(event) =>
              handleAction(event, () => deleteTask(task.id))
            }
            className="px-4 py-2 rounded-xl border border-red-500/20 text-red-300 hover:bg-red-500/10 inline-flex items-center gap-2"
          >
            <FiTrash2 />
            Delete
          </button>
        </div>
      </div>
    </article>
  );
}

export default TaskCard;
