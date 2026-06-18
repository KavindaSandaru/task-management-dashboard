import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  // Auto redirect if already logged in
  useEffect(() => {
    const user = localStorage.getItem("user");

    if (user) {
      navigate("/dashboard");
    }
  }, [navigate]);

  const handleLogin = () => {
  if (
    username === "Kavinda Sandaru" &&
    password === "123456"
  ) {
    localStorage.setItem("user", username);

    navigate("/dashboard");
  } else {
    alert("Invalid credentials");
  }
};

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-8">
        <h1 className="text-3xl font-bold text-white mb-6">
          Welcome Back
        </h1>

        <input
          type="text"
          placeholder="Enter username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="
            w-full
            bg-slate-950
            border
            border-slate-800
            rounded-xl
            p-4
            text-white
            mb-4
          "
        />

        <input
  type="password"
  placeholder="Enter password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
  className="
    w-full
    bg-slate-950
    border
    border-slate-800
    rounded-xl
    p-4
    text-white
    mb-4
  "
/>

        <button
          onClick={handleLogin}
          className="
            w-full
            bg-blue-600
            hover:bg-blue-700
            py-3
            rounded-xl
            text-white
            font-medium
          "
        >
          Login
        </button>
      </div>
    </div>
  );
}

export default Login;