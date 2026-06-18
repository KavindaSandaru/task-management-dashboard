import {
  FiCalendar,
  FiClock,
  FiEdit2,
  FiFlag,
  FiX,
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

const formatDate = (value, fallback) => {
  if (!value) {
    return fallback;
  }

  const date = value.includes("T")
    ? new Date(value)
    : new Date(`${value}T00:00:00`);

  return date.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

function TaskModal({
  task,
  onClose,
  onEdit,
}) {
  if (!task) return null;

  const status =
    task.status || (task.completed ? "Completed" : "Todo");
  const priority = task.priority || "Medium";
  const statusClass =
    statusStyles[status] || statusStyles.Todo;
  const priorityClass =
    priorityStyles[priority] || priorityStyles.Medium;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl p-8">
        <div className="flex items-start justify-between gap-4 mb-6">
          <div className="min-w-0">
            <h2 className="text-3xl font-bold break-words">
              {task.title}
            </h2>

            <p className="text-slate-400 mt-3 break-words">
              {task.description || "No description added."}
            </p>
          </div>

          <button
            onClick={onClose}
            className="w-10 h-10 rounded-xl border border-slate-700 text-slate-300 hover:text-white hover:border-slate-500 flex items-center justify-center flex-shrink-0"
            aria-label="Close task details"
          >
            <FiX />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-4">
            <p className="text-xs uppercase tracking-wider text-slate-500 mb-2">
              Status
            </p>
            <span
              className={`px-3 py-1 rounded-full text-sm border inline-flex ${statusClass}`}
            >
              {status}
            </span>
          </div>

          <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-4">
            <p className="text-xs uppercase tracking-wider text-slate-500 mb-2">
              Priority
            </p>
            <span
              className={`px-3 py-1 rounded-full text-sm border inline-flex items-center gap-2 ${priorityClass}`}
            >
              <FiFlag />
              {priority}
            </span>
          </div>

          <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-4">
            <p className="text-xs uppercase tracking-wider text-slate-500 mb-2">
              Due Date
            </p>
            <p className="text-slate-200 inline-flex items-center gap-2">
              <FiCalendar />
              {formatDate(task.dueDate, "No due date")}
            </p>
          </div>

          <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-4">
            <p className="text-xs uppercase tracking-wider text-slate-500 mb-2">
              Created
            </p>
            <p className="text-slate-200 inline-flex items-center gap-2">
              <FiClock />
              {formatDate(task.createdAt, "Unknown")}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {onEdit && (
            <button
              onClick={() => onEdit(task)}
              className="bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-xl inline-flex items-center gap-2"
            >
              <FiEdit2 />
              Edit Task
            </button>
          )}

          <button
            onClick={onClose}
            className="px-5 py-3 rounded-xl border border-slate-700 text-slate-300 hover:text-white hover:border-slate-500"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default TaskModal;
