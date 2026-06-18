import { FiBookOpen, FiBarChart2 } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

function Help() {

const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-950 text-white p-10">

      <h1 className="text-4xl font-bold mb-8">
        Help Center
      </h1>

      {/* Task Management Guide */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 mb-8">
        <div className="flex items-center gap-3 mb-4">
          <FiBookOpen size={24} />
          <h2 className="text-2xl font-semibold">
            How TaskFlow Works
          </h2>
        </div>

        <ol className="space-y-4 text-slate-300">
          <li>1. Create a Task<br></br>
Start by creating a new task and giving it a clear title to keep your work organized.</li>
          <li>2. Add a Description<br></br>
Provide detailed information, requirements, or notes so you always know what needs to be done.</li>
          <li>3. Mark Tasks as Completed<br></br>
Update your progress by marking finished tasks as completed and keep your task list up to date.</li>
          <li>4. Track Progress from the Dashboard<br></br>
Monitor completed and pending tasks, view statistics, and stay on top of your productivity.</li>
        </ol>

        <button
          onClick={() => navigate("/dashboard")}
          className="
            mt-6
            bg-blue-600
            hover:bg-blue-700
            px-6
            py-3
            rounded-xl
          "
        >
          Getting Started
        </button>
      </div>

      {/* Statistics */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-4">
          <FiBarChart2 size={24} />
          <h2 className="text-2xl font-semibold">
            Your Productivity
          </h2>
        </div>

        <div className="space-y-3 text-slate-300">
          <p>Total Tasks: 25</p>
          <p>Completed: 18</p>
          <p>Pending: 7</p>
        </div>

        <div className="mt-6">
          <p className="text-green-400 text-xl font-semibold">
            Completion Rate: 72%
          </p>
        </div>

        <button
        onClick={() =>
        navigate("/dashboard?filter=completed")}
          className="
            mt-6
            bg-blue-600
            hover:bg-blue-700
            px-6
            py-3
            rounded-xl
          "
        >
          View Stats
        </button>
      </div>

    </div>
  );
}

export default Help;