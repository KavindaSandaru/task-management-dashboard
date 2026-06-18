import { useNavigate } from "react-router-dom";
import TaskForm from "../components/TaskForm";

const API_URL = "http://localhost:5000/api/tasks";

function CreateTask() {
  const navigate = useNavigate();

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

      navigate("/dashboard");
    } catch (error) {
      console.error("Failed to add task:", error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-10">
      <div className="max-w-2xl">
        <TaskForm
          onSave={addTask}
          onCancel={() => navigate("/dashboard")}
        />
      </div>
    </div>
  );
}

export default CreateTask;
