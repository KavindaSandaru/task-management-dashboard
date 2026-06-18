import { useState } from "react";
import { FiPlus, FiSave, FiX } from "react-icons/fi";

const priorities = ["Low", "Medium", "High"];
const statuses = ["Todo", "In Progress", "Completed"];

function TaskForm({
  initialTask = null,
  onSave,
  onCancel,
}) {
  const isEditing = Boolean(initialTask);
  const [title, setTitle] = useState(initialTask?.title || "");
  const [description, setDescription] = useState(
    initialTask?.description || ""
  );
  const [priority, setPriority] = useState(
    initialTask?.priority || "Medium"
  );
  const [status, setStatus] = useState(
    initialTask?.status ||
      (initialTask?.completed ? "Completed" : "Todo")
  );
  const [dueDate, setDueDate] = useState(
    initialTask?.dueDate || ""
  );
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim() || isSaving) {
      return;
    }

    setIsSaving(true);

    try {
      await onSave({
        title: title.trim(),
        description: description.trim(),
        priority,
        status,
        dueDate,
        completed: status === "Completed",
      });

      if (!isEditing) {
        setTitle("");
        setDescription("");
        setPriority("Medium");
        setStatus("Todo");
        setDueDate("");
      }
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-slate-900 border border-slate-800 rounded-2xl p-6"
    >
      <div className="flex items-start justify-between gap-4 mb-5">
        <div>
          <h2 className="text-xl font-bold">
            {isEditing ? "Edit Task" : "Add New Task"}
          </h2>
        </div>

        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="w-10 h-10 rounded-xl border border-slate-700 text-slate-300 hover:text-white hover:border-slate-500 flex items-center justify-center"
            aria-label="Close form"
          >
            <FiX />
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <label className="md:col-span-2">
          <span className="text-sm text-slate-300">Title</span>
          <input
            type="text"
            placeholder="Task title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full p-3 rounded-lg bg-zinc-800 mt-2 outline-none border border-transparent focus:border-blue-500"
          />
        </label>

        <label className="md:col-span-2">
          <span className="text-sm text-slate-300">Description</span>
          <textarea
            placeholder="Task description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full min-h-28 p-3 rounded-lg bg-zinc-800 mt-2 outline-none border border-transparent focus:border-blue-500 resize-y"
          />
        </label>

        <label>
          <span className="text-sm text-slate-300">Priority</span>
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="w-full p-3 rounded-lg bg-zinc-800 mt-2 outline-none border border-transparent focus:border-blue-500"
          >
            {priorities.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>

        <label>
          <span className="text-sm text-slate-300">Status</span>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full p-3 rounded-lg bg-zinc-800 mt-2 outline-none border border-transparent focus:border-blue-500"
          >
            {statuses.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>

        <label>
          <span className="text-sm text-slate-300">Due Date</span>
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="w-full p-3 rounded-lg bg-zinc-800 mt-2 outline-none border border-transparent focus:border-blue-500"
          />
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-3 mt-6">
        <button
          type="submit"
          disabled={isSaving}
          className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200 px-6 py-3 rounded-xl font-medium text-white flex items-center gap-2 shadow-lg shadow-blue-500/20"
        >
          {isEditing ? <FiSave /> : <FiPlus />}
          {isSaving
            ? "Saving..."
            : isEditing
            ? "Save Changes"
            : "Add Task"}
        </button>

        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="px-6 py-3 rounded-xl border border-slate-700 text-slate-300 hover:text-white hover:border-slate-500"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default TaskForm;
