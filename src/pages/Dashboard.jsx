import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import TaskCard from "../components/TaskCard";
import TaskForm from "../components/TaskForm";
import Topbar from "../components/Topbar";
import {
  FiAlertTriangle,
  FiCalendar,
  FiFlag,
  FiPercent,
  FiPlus,
  FiX,
} from "react-icons/fi";
import TaskModal from "../components/TaskModal";

const API_URL = "http://localhost:5000/api/tasks";

const parseLocalDate = (dateString) => {
  if (!dateString) {
    return null;
  }

  const [year, month, day] = dateString.split("-").map(Number);

  if (!year || !month || !day) {
    return null;
  }

  return new Date(year, month - 1, day);
};

const getToday = () => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return today;
};

function StatCard({
  label,
  value,
  detail,
  tone = "text-white",
  icon,
}) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
      <div className="flex items-center justify-between gap-3">
        <p className="text-slate-400 text-sm">{label}</p>
        <div className="w-10 h-10 rounded-xl bg-slate-800 text-slate-300 flex items-center justify-center">
          {icon}
        </div>
      </div>

      <h2 className={`text-3xl font-bold mt-3 ${tone}`}>
        {value}
      </h2>

      <p className="text-slate-500 text-sm mt-2">{detail}</p>
    </div>
  );
}

function Dashboard({
  searchTerm = "",
  setSearchTerm = () => {},
}) {
  const [filter, setFilter] = useState("all");
  const [tasks, setTasks] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [editingTask, setEditingTask] = useState(null);

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const pendingTasks = tasks.filter(
    (task) => !task.completed
  ).length;

  const today = getToday();

  const dueTodayTasks = tasks.filter((task) => {
    const dueDate = parseLocalDate(task.dueDate);
    return (
      dueDate &&
      !task.completed &&
      dueDate.getTime() === today.getTime()
    );
  }).length;

  const overdueTasks = tasks.filter((task) => {
    const dueDate = parseLocalDate(task.dueDate);
    return dueDate && !task.completed && dueDate < today;
  }).length;

  const highPriorityTasks = tasks.filter(
    (task) => task.priority === "High"
  ).length;

  const completionRate = tasks.length
    ? Math.round((completedTasks / tasks.length) * 100)
    : 0;

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error("Failed to fetch tasks");
        }

        const data = await response.json();
        setTasks(data);
      } catch (error) {
        console.error("Failed to fetch tasks:", error);
      }
    };

    fetchTasks();
  }, []);

  const addTask = async (taskData) => {
    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(taskData),
      });

      if (!response.ok) {
        throw new Error("Failed to add task");
      }

      const newTask = await response.json();

      setTasks((prevTasks) => [...prevTasks, newTask]);
      setShowForm(false);
    } catch (error) {
      console.error("Failed to add task:", error);
    }
  };

  const updateTask = async (id, taskData) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(taskData),
      });

      if (!response.ok) {
        throw new Error("Failed to update task");
      }

      const updatedTask = await response.json();

      setTasks((prevTasks) =>
        prevTasks.map((task) =>
          task.id === id ? updatedTask : task
        )
      );

      setSelectedTask((task) =>
        task?.id === id ? updatedTask : task
      );
      setEditingTask(null);
    } catch (error) {
      console.error("Failed to update task:", error);
    }
  };

  const toggleComplete = async (task) => {
    const completed = !task.completed;

    await updateTask(task.id, {
      completed,
      status: completed ? "Completed" : "Todo",
    });
  };

  const deleteTask = async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete task");
      }

      setTasks((prevTasks) =>
        prevTasks.filter((task) => task.id !== id)
      );

      setSelectedTask((task) => (task?.id === id ? null : task));
      setEditingTask((task) => (task?.id === id ? null : task));
    } catch (error) {
      console.error("Failed to delete task:", error);
    }
  };

  const openEditTask = (task) => {
    setEditingTask(task);
    setSelectedTask(null);
    setShowForm(false);
  };

  const filteredTasks = tasks.filter((task) => {
    const matchesFilter =
      filter === "completed"
        ? task.completed
        : filter === "pending"
        ? !task.completed
        : true;

    const term = searchTerm.toLowerCase();
    const matchesSearch =
      (task.title || "").toLowerCase().includes(term) ||
      (task.description || "").toLowerCase().includes(term);

    return matchesFilter && matchesSearch;
  });

  const pageTitle =
    filter === "completed"
      ? "Completed Tasks"
      : filter === "pending"
      ? "Pending Tasks"
      : "All Tasks";

  const pageTone =
    filter === "completed"
      ? "text-green-400"
      : filter === "pending"
      ? "text-yellow-400"
      : "text-blue-400";

  return (
    <div className="h-screen flex bg-gradient-to-br from-[#020617] via-[#0F172A] to-[#020617] text-white">
      <Sidebar
        filter={filter}
        setFilter={setFilter}
        totalTasks={tasks.length}
        completedTasks={completedTasks}
        pendingTasks={pendingTasks}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <Topbar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          tasks={tasks}
          setSelectedTask={setSelectedTask}
        />

        <main className="flex-1 p-10 bg-slate-950 overflow-y-auto">
          <div className="mb-6">
            <h1 className={`text-3xl font-bold ${pageTone}`}>
              {pageTitle} ({filteredTasks.length})
            </h1>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-6 gap-4 mb-8">
            <StatCard
              label="Total Tasks"
              value={tasks.length}
              detail="All tasks"
              icon={<FiCalendar />}
            />

            <StatCard
              label="Completed"
              value={completedTasks}
              detail="Tasks finished"
              tone="text-green-400"
              icon={<FiCalendar />}
            />

            <StatCard
              label="Pending"
              value={pendingTasks}
              detail="Tasks remaining"
              tone="text-yellow-400"
              icon={<FiCalendar />}
            />

            <StatCard
              label="Due Today"
              value={dueTodayTasks}
              detail="Need attention"
              tone="text-blue-400"
              icon={<FiCalendar />}
            />

            <StatCard
              label="Overdue"
              value={overdueTasks}
              detail="Past due date"
              tone="text-red-400"
              icon={<FiAlertTriangle />}
            />

            <StatCard
              label="Completion Rate"
              value={`${completionRate}%`}
              detail={`${highPriorityTasks} high priority`}
              tone="text-purple-300"
              icon={highPriorityTasks > 0 ? <FiFlag /> : <FiPercent />}
            />
          </div>

          <div className="flex items-center justify-between mb-6">
            <button
              onClick={() => {
                setShowForm(!showForm);
                setEditingTask(null);
              }}
              className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 transition-all duration-200 px-6 py-3 rounded-xl font-medium text-white flex items-center gap-2 shadow-lg shadow-blue-500/20"
            >
              {showForm ? <FiX /> : <FiPlus />}
              {showForm ? "Close Form" : "Add Task"}
            </button>
          </div>

          {showForm && (
            <div className="mt-6 mb-8">
              <TaskForm
                onSave={addTask}
                onCancel={() => setShowForm(false)}
              />
            </div>
          )}

          <div className="grid gap-4">
            {filteredTasks.length > 0 ? (
              filteredTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  toggleComplete={toggleComplete}
                  deleteTask={deleteTask}
                  onSelect={setSelectedTask}
                  onEdit={openEditTask}
                />
              ))
            ) : (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center text-slate-400">
                No tasks found.
              </div>
            )}
          </div>
        </main>
      </div>

      {selectedTask && (
        <TaskModal
          task={selectedTask}
          onClose={() => setSelectedTask(null)}
          onEdit={openEditTask}
        />
      )}

      {editingTask && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="w-full max-w-2xl">
            <TaskForm
              key={editingTask.id}
              initialTask={editingTask}
              onSave={(taskData) =>
                updateTask(editingTask.id, taskData)
              }
              onCancel={() => setEditingTask(null)}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
