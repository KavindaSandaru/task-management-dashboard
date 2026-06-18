import { useEffect, useMemo, useState } from "react";
import {
  FiAlertTriangle,
  FiCalendar,
  FiChevronLeft,
  FiChevronRight,
  FiClock,
  FiFlag,
} from "react-icons/fi";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import TaskModal from "../components/TaskModal";

const API_URL = "http://localhost:5000/api/tasks";
const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const priorityStyles = {
  High: "bg-red-500/20 text-red-200 border-red-500/30",
  Medium: "bg-amber-500/20 text-amber-100 border-amber-500/30",
  Low: "bg-emerald-500/20 text-emerald-100 border-emerald-500/30",
};

const pad = (value) => String(value).padStart(2, "0");

const toDateKey = (date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(
    date.getDate()
  )}`;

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

const formatMonth = (date) =>
  date.toLocaleDateString(undefined, {
    month: "long",
    year: "numeric",
  });

const formatShortDate = (dateString) => {
  const date = parseLocalDate(dateString);

  if (!date) {
    return "No due date";
  }

  return date.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
  });
};

function CalendarStat({ label, value, icon, tone = "text-white" }) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-slate-400">{label}</p>
        <div className="w-10 h-10 rounded-xl bg-slate-800 text-slate-300 flex items-center justify-center">
          {icon}
        </div>
      </div>

      <p className={`text-3xl font-bold mt-3 ${tone}`}>{value}</p>
    </div>
  );
}

function Calendar() {
  const [tasks, setTasks] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTask, setSelectedTask] = useState(null);
  const [currentMonth, setCurrentMonth] = useState(() => {
    const today = new Date();
    return new Date(today.getFullYear(), today.getMonth(), 1);
  });

  const todayKey = toDateKey(new Date());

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
        console.error("Failed to fetch calendar tasks:", error);
      }
    };

    fetchTasks();
  }, []);

  const tasksByDate = useMemo(() => {
    return tasks.reduce((dates, task) => {
      if (!task.dueDate) {
        return dates;
      }

      const existing = dates[task.dueDate] || [];
      return {
        ...dates,
        [task.dueDate]: [...existing, task],
      };
    }, {});
  }, [tasks]);

  const calendarDays = useMemo(() => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const firstDay = new Date(year, month, 1);
    const cells = [];

    for (let offset = firstDay.getDay(); offset > 0; offset -= 1) {
      cells.push({
        date: new Date(year, month, 1 - offset),
        isCurrentMonth: false,
      });
    }

    const daysInMonth = new Date(year, month + 1, 0).getDate();

    for (let day = 1; day <= daysInMonth; day += 1) {
      cells.push({
        date: new Date(year, month, day),
        isCurrentMonth: true,
      });
    }

    let nextDay = 1;

    while (cells.length < 42) {
      cells.push({
        date: new Date(year, month + 1, nextDay),
        isCurrentMonth: false,
      });
      nextDay += 1;
    }

    return cells;
  }, [currentMonth]);

  const today = parseLocalDate(todayKey);

  const completedTasks = tasks.filter((task) => task.completed).length;
  const pendingTasks = tasks.length - completedTasks;
  const scheduledTasks = tasks.filter((task) => task.dueDate).length;
  const dueTodayTasks = tasksByDate[todayKey]?.length || 0;
  const overdueTasks = tasks.filter((task) => {
    const dueDate = parseLocalDate(task.dueDate);
    return dueDate && today && dueDate < today && !task.completed;
  }).length;

  const upcomingTasks = tasks
    .filter((task) => task.dueDate)
    .map((task) => ({
      ...task,
      dueDateObject: parseLocalDate(task.dueDate),
    }))
    .filter((task) => task.dueDateObject)
    .sort((a, b) => a.dueDateObject - b.dueDateObject)
    .slice(0, 8);

  const moveMonth = (direction) => {
    setCurrentMonth(
      (month) =>
        new Date(
          month.getFullYear(),
          month.getMonth() + direction,
          1
        )
    );
  };

  const goToToday = () => {
    const now = new Date();
    setCurrentMonth(new Date(now.getFullYear(), now.getMonth(), 1));
  };

  return (
    <div className="h-screen flex bg-gradient-to-br from-[#020617] via-[#0F172A] to-[#020617] text-white">
      <Sidebar
        filter="calendar"
        setFilter={() => {}}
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

        <main className="flex-1 bg-slate-950 overflow-y-auto p-10">
          <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-5 mb-8">
            <div>
              <h1 className="text-3xl font-bold text-blue-400">
                Calendar
              </h1>
              <p className="text-slate-400 mt-2">
                {scheduledTasks} tasks scheduled by due date
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => moveMonth(-1)}
                className="w-11 h-11 rounded-xl border border-slate-700 text-slate-300 hover:text-white hover:border-slate-500 flex items-center justify-center"
                aria-label="Previous month"
              >
                <FiChevronLeft />
              </button>

              <div className="min-w-48 text-center px-5 py-3 rounded-xl bg-slate-900 border border-slate-800 font-semibold">
                {formatMonth(currentMonth)}
              </div>

              <button
                onClick={() => moveMonth(1)}
                className="w-11 h-11 rounded-xl border border-slate-700 text-slate-300 hover:text-white hover:border-slate-500 flex items-center justify-center"
                aria-label="Next month"
              >
                <FiChevronRight />
              </button>

              <button
                onClick={goToToday}
                className="px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 font-medium"
              >
                Today
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <CalendarStat
              label="Scheduled"
              value={scheduledTasks}
              icon={<FiCalendar />}
              tone="text-blue-300"
            />

            <CalendarStat
              label="Due Today"
              value={dueTodayTasks}
              icon={<FiClock />}
              tone="text-amber-300"
            />

            <CalendarStat
              label="Overdue"
              value={overdueTasks}
              icon={<FiAlertTriangle />}
              tone="text-red-300"
            />
          </div>

          <div className="grid grid-cols-1 2xl:grid-cols-[minmax(0,1fr)_22rem] gap-6">
            <section className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
              <div className="grid grid-cols-7 border-b border-slate-800 bg-slate-950/60">
                {weekdays.map((weekday) => (
                  <div
                    key={weekday}
                    className="px-3 py-3 text-center text-xs uppercase tracking-wider text-slate-500"
                  >
                    {weekday}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-7">
                {calendarDays.map(({ date, isCurrentMonth }) => {
                  const dateKey = toDateKey(date);
                  const dayTasks = tasksByDate[dateKey] || [];
                  const visibleTasks = dayTasks.slice(0, 3);
                  const hiddenTaskCount =
                    dayTasks.length - visibleTasks.length;
                  const isToday = dateKey === todayKey;

                  return (
                    <div
                      key={dateKey}
                      className={`min-h-32 border-r border-b border-slate-800 p-3 ${
                        isCurrentMonth
                          ? "bg-slate-900"
                          : "bg-slate-950/70"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span
                          className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${
                            isToday
                              ? "bg-blue-600 text-white"
                              : isCurrentMonth
                              ? "text-slate-200"
                              : "text-slate-600"
                          }`}
                        >
                          {date.getDate()}
                        </span>
                      </div>

                      <div className="space-y-2">
                        {visibleTasks.map((task) => {
                          const priorityClass =
                            priorityStyles[task.priority] ||
                            priorityStyles.Medium;

                          return (
                            <button
                              key={task.id}
                              onClick={() => setSelectedTask(task)}
                              className={`w-full text-left border rounded-lg px-2 py-2 text-xs leading-snug hover:border-blue-400 transition ${priorityClass}`}
                            >
                              <span className="block truncate font-medium">
                                {task.title}
                              </span>
                              <span className="mt-1 flex items-center gap-1 opacity-80">
                                <FiFlag />
                                {task.priority || "Medium"}
                              </span>
                            </button>
                          );
                        })}

                        {hiddenTaskCount > 0 && (
                          <div className="text-xs text-slate-500 px-2">
                            +{hiddenTaskCount} more
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            <aside className="space-y-4">
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
                <h2 className="text-xl font-semibold mb-4">
                  Upcoming Deadlines
                </h2>

                <div className="space-y-3">
                  {upcomingTasks.length > 0 ? (
                    upcomingTasks.map((task) => (
                      <button
                        key={task.id}
                        onClick={() => setSelectedTask(task)}
                        className="w-full text-left bg-slate-950/70 border border-slate-800 hover:border-blue-500 rounded-xl p-4 transition"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <p className="font-medium truncate">
                              {task.title}
                            </p>
                            <p className="text-sm text-slate-500 mt-1">
                              {formatShortDate(task.dueDate)}
                            </p>
                          </div>

                          <span
                            className={`px-2 py-1 rounded-full text-xs border ${
                              priorityStyles[task.priority] ||
                              priorityStyles.Medium
                            }`}
                          >
                            {task.priority || "Medium"}
                          </span>
                        </div>
                      </button>
                    ))
                  ) : (
                    <p className="text-slate-400">
                      No scheduled tasks yet.
                    </p>
                  )}
                </div>
              </div>
            </aside>
          </div>
        </main>
      </div>

      {selectedTask && (
        <TaskModal
          task={selectedTask}
          onClose={() => setSelectedTask(null)}
        />
      )}
    </div>
  );
}

export default Calendar;
