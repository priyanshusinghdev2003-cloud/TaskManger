import React, { useContext, useState } from "react";
import { UserContext } from "../context/userContext";

function UpdateTask({ editTask, setEditTask }) {
  const { UpdateTask, getTasks } = useContext(UserContext);
  const [title, setTitle] = useState(editTask?.title || "");
  const [description, setDescription] = useState(editTask?.description || "");
  const [priority, setPriority] = useState(editTask?.priority || "low");
  const [status, setStatus] = useState(editTask?.status || "pending");
  const [deadLine, setDeadLine] = useState(
    editTask?.deadLine ? editTask.deadLine.split("T")[0] : ""
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    const updatedTask = { title, description, priority, status, deadLine };
    const id = editTask?._id;
    UpdateTask({ updatedTask, id });
    getTasks();
    setEditTask(null);
  };

  return (
    <div className="fixed inset-0 flex justify-center items-center bg-black/50 z-50">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-md relative">
        <button
          onClick={() => setEditTask(null)}
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-gray-200 hover:bg-gray-300 text-gray-600 font-bold"
        >
          ×
        </button>

        <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Update Task
        </h1>

        <form className="flex flex-col space-y-4" onSubmit={handleSubmit}>
          {/* Title */}
          <input
            type="text"
            placeholder="Task Title"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
          />

          {/* Description */}
          <textarea
            placeholder="Task Description"
            rows="3"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
          />

          {/* Priority */}
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="low">🟢 Low</option>
            <option value="medium">🟡 Medium</option>
            <option value="high">🔴 High</option>
          </select>

          {/* Status */}
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="completed">🟢 Completed</option>
            <option value="in-progress">🟡 In Progress</option>
            <option value="pending">🔴 Pending</option>
          </select>

          {/* Deadline */}
          <input
            type="date"
            required
            value={deadLine}
            onChange={(e) => setDeadLine(e.target.value)}
            className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
          />

          <button
            type="submit"
            className="bg-blue-600 text-white rounded-lg py-3 font-semibold hover:bg-blue-700 transition"
          >
            Update Task
          </button>
        </form>
      </div>
    </div>
  );
}

export default UpdateTask;
