import {
  FiSearch,
  FiBell,
  FiUser,
  FiSettings,
  FiLogOut,
  FiChevronDown,
} from "react-icons/fi";

import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Topbar({
  searchTerm = "",
  setSearchTerm = () => {},
  tasks = [],
  setSelectedTask = () => {},
}) {
  const navigate = useNavigate();

  const [openMenu, setOpenMenu] = useState(false);

  const username =
    localStorage.getItem("user") || "Guest";

  const showSearch =
    typeof searchTerm === "string";

  const searchResults = tasks.filter(
    (task) => {
      const term = searchTerm.toLowerCase();

      return (
        (task.title || "")
          .toLowerCase()
          .includes(term) ||
        (task.description || "")
          .toLowerCase()
          .includes(term)
      );
    }
  );

  return (
    <header className="h-20 border-b border-slate-800 bg-slate-950 px-8 flex justify-end items-center">
      <div className="flex items-center gap-4">

        {/* Search */}
        {showSearch && (
          <div className="relative">
            <FiSearch
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              size={18}
            />

            <input
              type="text"
              placeholder="Search tasks..."
              value={searchTerm}
              onChange={(e) =>
                setSearchTerm(e.target.value)
              }
              className="
                w-[400px]
                bg-slate-900
                border
                border-slate-800
                rounded-xl
                pl-12
                pr-4
                py-3
                text-white
                outline-none
                focus:border-blue-500
              "
            />

            {searchTerm.trim() !== "" && (
              <div
                className="
                  absolute
                  top-14
                  left-0
                  w-full
                  bg-slate-900
                  border
                  border-slate-800
                  rounded-xl
                  shadow-2xl
                  overflow-hidden
                  z-50
                "
              >
                {searchResults.length > 0 ? (
                  searchResults
                    .slice(0, 5)
                    .map((task) => (
                      <button
                        key={task.id}
                        onClick={() => {
                          setSelectedTask(task);
                          setSearchTerm("");
                        }}
                        className="
                          w-full
                          text-left
                          px-4
                          py-3
                          hover:bg-slate-800
                          border-b
                          border-slate-800
                          transition
                        "
                      >
                        <p className="font-medium text-white">
                          {task.title}
                        </p>

                        <p className="text-sm text-slate-400 truncate">
                          {task.description || "No description added."}
                        </p>
                      </button>
                    ))
                ) : (
                  <div className="px-4 py-4 text-slate-400">
                    No tasks found
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Notifications */}
        <button
          className="
            w-11
            h-11
            rounded-xl
            bg-slate-900
            border
            border-slate-800
            flex
            items-center
            justify-center
          "
        >
          <FiBell />
        </button>

        {/* Profile Dropdown */}
        <div className="relative">
          <button
            onClick={() =>
              setOpenMenu(!openMenu)
            }
            className="flex items-center gap-3 hover:bg-slate-800 px-3 py-2 rounded-xl transition"
          >
            <div className="w-11 h-11 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center font-semibold">
              {username.charAt(0).toUpperCase()}
            </div>

            <div className="text-left w-40">
              <p className="font-medium">
                {username}
              </p>

              <p className="text-xs text-slate-400">
                User
              </p>
            </div>

            <FiChevronDown
              size={18}
              className={`transition-transform ${
                openMenu ? "rotate-180" : ""
              }`}
            />
          </button>

          {openMenu && (
            <div
              className="
                absolute
                right-0
                top-14
                w-67
                bg-slate-900
                border
                border-slate-800
                rounded-xl
                shadow-2xl
                overflow-hidden
                z-50
              "
            >
              <div className="p-4 border-b border-slate-800">
                <p className="font-medium text-white">
                  {username}
                </p>

                <p className="text-sm text-slate-400">
                  user@example.com
                </p>
              </div>

              <button
                onClick={() =>
                  navigate("/account")
                }
                className="w-full flex items-center gap-3 px-4 py-3 hover:bg-slate-800"
              >
                <FiUser size={18} />
                <span>Account</span>
              </button>

              <button
                onClick={() =>
                  navigate("/settings")
                }
                className="w-full flex items-center gap-3 px-4 py-3 hover:bg-slate-800"
              >
                <FiSettings size={18} />
                <span>Settings</span>
              </button>

              <div className="border-t border-slate-800"></div>

              <button
                onClick={() => {
                  localStorage.removeItem(
                    "user"
                  );
                  navigate("/");
                }}
                className="w-full flex items-center gap-3 px-4 py-3 hover:bg-red-500/10 text-red-400"
              >
                <FiLogOut size={18} />
                <span>Logout</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Topbar;
