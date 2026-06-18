function Navbar({ addTask }) {
  return (
    <nav className="h-16 border-b border-zinc-800 flex items-center justify-between px-6">
      <h1 className="text-xl font-bold">
        TaskFlow
      </h1>

      <button
        onClick={addTask}
        className="bg-white text-black px-4 py-2 rounded-lg font-medium hover:opacity-80 transition"
      >
        Add Task
      </button>
    </nav>
  );
}

export default Navbar;