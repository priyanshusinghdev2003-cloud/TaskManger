import React, { useContext } from "react";
import { UserContext } from "../context/userContext";
import toast, { Toaster } from "react-hot-toast";
function AddNewTask({ setAddTaskForm }) {
  const { addTask, getTasks } = useContext(UserContext);
  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);

    const taskData = {
      title: formData.get("title"),
      description: formData.get("description"),
      priority: formData.get("priority"),
      deadLine: formData.get("deadLine"),
    };
    const res = await addTask(taskData);
    if (res?.status) {
      toast.success(res?.data?.message);
    } else {
      toast.error("There Some problem Occur");
    }

    getTasks();
    setAddTaskForm(false);
  };

  return (
    <div className="fixed inset-0 flex justify-center items-center bg-black/50 z-50">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-md relative">
        {/* Close Button */}
        <button
          onClick={() => setAddTaskForm(false)}
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-gray-200 hover:bg-gray-300 text-gray-600 font-bold"
        >
          ×
        </button>

        {/* Title */}
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Add New Task
        </h1>

        {/* Form */}
        <form className="flex flex-col space-y-4" onSubmit={handleSubmit}>
          <input
            type="text"
            name="title"
            id="title"
            placeholder="Task Title"
            required
            className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
          />

          <textarea
            name="description"
            id="description"
            placeholder="Task Description"
            rows="3"
            className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
          />

          <select
            name="priority"
            id="priority"
            className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="low">🟢 Low</option>
            <option value="medium">🟡 Medium</option>
            <option value="high">🔴 High</option>
          </select>

          <input
            type="date"
            name="deadLine"
            id="deadLine"
            required
            className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
          />

          <button
            type="submit"
            className="bg-blue-600 text-white rounded-lg py-3 font-semibold hover:bg-blue-700 transition"
          >
            Create Task
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddNewTask;
