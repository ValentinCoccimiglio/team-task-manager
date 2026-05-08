"use client";

import { useState } from "react";
import { useTasks } from "@/context/TaskContext";

export default function Home() {
  const {
    tasks,
    addTask,
    toggleTask,
    deleteTask,
  } = useTasks();

  const [title, setTitle] = useState("");

  const handleSubmit = (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    addTask(title);
    setTitle("");
  };

  return (
    <main>
      <h1>Team Task Manager</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="New task..."
          value={title}
          onChange={(e) =>
            setTitle(e.target.value)
          }
        />

        <button type="submit">
          Add Task
        </button>
      </form>

      {tasks.map((task) => (
        <div key={task.id}>
          <h3>
            {task.completed ? "✅" : "⬜"}{" "}
            {task.title}
          </h3>

          <button
            onClick={() =>
              toggleTask(task.id)
            }
          >
            Complete
          </button>

          <button
            onClick={() =>
              deleteTask(task.id)
            }
          >
            Delete
          </button>
        </div>
      ))}
    </main>
  );
}