import {
  FiCheckSquare,
  FiList,
  FiClock,
  FiCheckCircle,
  FiPlusCircle,
  FiCalendar,
} from "react-icons/fi";

import { useNavigate } from "react-router-dom";

function Sidebar({ filter, setFilter, totalTasks, completedTasks, pendingTasks }) {

  const navigate = useNavigate();

  return (
    <aside className="w-72 h-full bg-gradient-to-b from-[#0B1220] to-[#020617] border-r border-slate-800 p-5 flex flex-col">

      {/* Logo */}
      <div className="flex items-center gap-3 mb-8 flex-shrink-0">
        <div className="w-12 h-12 rounded-xl bg-blue-950 flex items-center justify-center">
          <FiCheckSquare className="text-blue-400 text-lg" />
        </div>

        <h1 className="text-3xl font-bold text-white">
          TaskFlow
        </h1>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto pr-2">

        {/* Navigation */}
        <div className="space-y-3">

          <button
  onClick={() => {
    setFilter("all");
    navigate("/dashboard");
  }}
  className={`w-full flex items-center justify-between px-4 py-4 rounded-xl transition ${
    filter === "all"
      ? "bg-blue-950 text-blue-300"
      : "hover:bg-slate-800 text-white"
  }`}
>
  <div className="flex items-center gap-3">
    <FiList />
    All Tasks
  </div>

  <span className="text-sm bg-slate-800 px-2 py-1 rounded-lg">
    {totalTasks}
  </span>
</button>

          <button
            onClick={() => {
              setFilter("pending");
              navigate("/dashboard");
            }}
            className={`w-full flex items-center gap-3 px-4 py-4 rounded-xl transition ${
              filter === "pending"
                ? "bg-blue-950 text-blue-300"
                : "hover:bg-slate-800 text-white"
            }`}
          >
            <FiClock />
            Pending
            <span>{pendingTasks}</span>
          </button>

          <button
            onClick={() => {
              setFilter("completed");
              navigate("/dashboard");
            }}
            className={`w-full flex items-center gap-3 px-4 py-4 rounded-xl transition ${
              filter === "completed"
                ? "bg-blue-950 text-blue-300"
                : "hover:bg-slate-800 text-white"
            }`}
          >
            <FiCheckCircle />
            Completed
            <span>{completedTasks}</span>
          </button>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-800 my-5"></div>

        {/* Quick Actions */}
        <div>
          <p className="text-xs uppercase tracking-wider text-slate-500 mb-4">
            Quick Actions
          </p>

          <div className="space-y-3">
            
            <button 
            onClick={() => navigate("/create-task")}
            className="w-full flex items-center gap-3 px-4 py-4 rounded-xl hover:bg-slate-800 transition text-white">
              <FiPlusCircle />
              Add Task
            </button>

            <button 
            onClick={() => navigate("/calendar")}
            className={`w-full flex items-center gap-3 px-4 py-4 rounded-xl transition ${
              filter === "calendar"
                ? "bg-blue-950 text-blue-300"
                : "hover:bg-slate-800 text-white"
            }`}>
              <FiCalendar />
              Calendar
            </button>
          </div>
        </div>

        {/* Stay Organized Card */}
        <div className="mt-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-lg shadow-blue-950/30">
            <h3 className="text-lg font-semibold text-white mb-3">
              Stay Organized
            </h3>

            <p className="text-slate-400 mb-6 leading-relaxed">
              Break down large tasks into smaller,
              manageable steps.
            </p>

            <button
  onClick={() => navigate("/help")}
  className="
    relative
    overflow-hidden
    bg-blue-600
    px-5
    py-2
    rounded-xl
    text-white
  "
>
  <span className="relative z-10">
    Learn More
  </span>

  <span
    className="
      absolute
      inset-0
      -translate-x-full
      animate-[shimmer_2s_infinite]
      bg-gradient-to-r
      from-transparent
      via-white/20
      to-transparent
    "
  />
</button>
          </div>
        </div>

      </div>

      {/* Footer - Always Visible */}
      <div className="pt-5 border-t border-slate-800 flex-shrink-0">
        <p className="text-slate-500 text-sm">
          © 2026 TaskFlow
        </p>

        <p className="text-slate-600 text-sm mt-2">
          All rights reserved.
        </p>
      </div>

    </aside>
  );
}

export default Sidebar;
