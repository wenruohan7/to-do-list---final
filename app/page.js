"use client";
import { useState } from "react";

export default function Home() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");
  const [confirmIndex, setConfirmIndex] = useState(null);

  const addTask = () => {
    if (!task.trim()) return;
    setTasks([...tasks, { text: task, completed: false }]);
    setTask("");
  };

  const toggleTask = (index) => {
    setTasks(
      tasks.map((t, i) =>
        i === index ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const deleteTask = (indexToDelete) => {
    setTasks(tasks.filter((_, i) => i !== indexToDelete));
    setConfirmIndex(null);
  };

  const filteredTasks = tasks.filter((t) => {
    if (filter === "active") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });

  return (
    <div className="flex min-h-screen items-center justify-center bg-black p-4">
      <div className="w-full max-w-md rounded-xl bg-black p-8 shadow-lg border border-white">
        <h1 className="mb-8 text-center text-3xl font-bold text-white">
          To-Do list
        </h1>

        <div className="mb-6 flex gap-2">
          <input
            value={task}
            onChange={(e) => setTask(e.target.value)}
            type="text"
            placeholder="Add a new task..."
            className="w-full rounded-lg border border-gray-200 px-4 py-3 outline-none focus:border-blue-500"
          />
          <button
            onClick={addTask}
            className="rounded-lg bg-blue-500 px-6 py-3 font-semibold text-white hover:bg-blue-600"
          >
            Add
          </button>
        </div>

        <div className="mb-6 flex gap-2 justify-center">
          <button
            onClick={() => setFilter("all")}
            className={`rounded-lg px-4 py-2 text-sm font-medium ${filter === "all"
                ? "bg-blue-500 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
          >
            All
          </button>
          <button
            onClick={() => setFilter("active")}
            className={`rounded-lg px-4 py-2 text-sm font-medium ${filter === "active"
                ? "bg-blue-500 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
          >
            Active
          </button>
          <button
            onClick={() => setFilter("completed")}
            className={`rounded-lg px-4 py-2 text-sm font-medium ${filter === "completed"
                ? "bg-blue-500 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
          >
            Completed
          </button>
        </div>

        <ul className="space-y-4">
          {filteredTasks.length === 0 ? (
            <p className="text-center text-gray-500">
              No tasks yet. Add one above!
            </p>
          ) : (
            filteredTasks.map((t, i) => (
              <li
                key={i}
                className="flex items-center justify-between rounded-xl bg-gray-100 px-4 py-4"
              >
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => toggleTask(i)}
                    className={`flex h-6 w-6 items-center justify-center rounded border ${t.completed
                        ? "bg-blue-500 border-blue-500"
                        : "border-gray-400"
                      }`}
                  >
                    {t.completed && "✓"}
                  </button>
                  <span
                    className={`text-lg ${t.completed
                        ? "line-through text-gray-400"
                        : "text-black"
                      }`}
                  >
                    {t.text}
                  </span>
                </div>

                {t.completed && (
                  confirmIndex === i ? (
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-gray-500">Sure?</span>
                      <button
                        onClick={() => deleteTask(i)}
                        className="rounded-lg bg-red-500 px-3 py-1 text-sm text-white hover:bg-red-600"
                      >
                        Yes
                      </button>
                      <button
                        onClick={() => setConfirmIndex(null)}
                        className="rounded-lg bg-gray-200 px-3 py-1 text-sm text-gray-600 hover:bg-gray-300"
                      >
                        No
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => setConfirmIndex(i)}
                      className="rounded-lg bg-red-100 px-4 py-2 text-red-500 hover:bg-red-200"
                    >
                      Delete
                    </button>
                  )
                )}
              </li>
            ))
          )}
        </ul>

        <footer className="mt-8 text-center text-sm text-gray-400">
          Powered by{" "}
          <span className="text-blue-500 font-medium">
            Alien gemstone
          </span>
        </footer>
      </div>
    </div>
  );
}
