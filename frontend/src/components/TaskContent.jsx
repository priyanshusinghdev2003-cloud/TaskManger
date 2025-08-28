import React, { useContext, useEffect, useState } from "react";
import { UserContext } from "../context/userContext";
import { SquarePen, Trash2 } from "lucide-react";
import AddNewTask from "./AddNewTask";
import toast from "react-hot-toast";
const FormatDate = (dateStr) => {
  if (!dateStr) return "";
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", {
    day: "2-digit",
    month: "short",
  });
};

function TaskContent({ setAddTaskForm, addTaskForm, selected }) {
  const {
    user,
    tasks: allTasks,
    getTasks,
    deleteTask,
    editTask,
    setEditTask,
    UpdateTask,
    refetch,
  } = useContext(UserContext);

  const handleDeleteTask = async (id) => {
    const res = await deleteTask({ id });
    if (res?.status) {
      toast.success(res?.data?.message || "Task deleted!");
      getTasks();
    } else {
      toast.error("There Some problem Occur");
    }
  };

  async function handleCompleteTask(e, task) {
    e.preventDefault();

    let updatedTask;
    if (e.target.checked) {
      updatedTask = { status: "completed" };
    } else {
      updatedTask = { status: "in-progress" };
    }
    const id = task?._id;
    UpdateTask({ updatedTask, id });
    getTasks();
    refetch();
  }

  useEffect(() => {
    if (user) {
      getTasks();
    }
  }, [user]);
  let tasks = [];
  if (String(selected).toLowerCase().split(" ").join("-") == "all") {
    tasks = allTasks;
  } else if (String(selected).toLowerCase().split(" ").join("-") == "pending") {
    tasks = allTasks.filter((task) => task.status == "pending");
  } else if (
    String(selected).toLowerCase().split(" ").join("-") == "completed"
  ) {
    tasks = allTasks.filter((task) => task.status == "completed");
  } else {
    tasks = allTasks.filter((task) => task.status == "in-progress");
  }
  const handleUpdateTask = (task) => {
    setEditTask(task);
  };

  return (
    <div
      className="md:flex-[5] bg-[#f9fafb] md:bg-white  w-full md:rounded-md md:shadow-md p-6 
    h-full "
    >
      {/* Header */}
      <div className="flex justify-between items-center border-b border-gray-200 pb-4 md:mb-4 ">
        <h1 className="text-2xl font-bold text-gray-700 hidden md:block">
          Task Manager
        </h1>
        <div className="flex items-center gap-4 w-full md:w-auto">
          <button
            onClick={() => setAddTaskForm(true)}
            className="bg-blue-600 hover:bg-blue-700 transition text-white rounded-md px-4 py-2 text-sm font-medium shadow cursor-pointer w-full md:w-auto"
          >
            Add Task
          </button>
          <p className="text-gray-600 hidden md:block">
            {user ? `User: ${user?.username}` : "Login"}
          </p>
        </div>
      </div>

      {/* Content Area */}
      <div
        className="text-gray-500 text-center py-10 flex flex-col gap-3 
                md:overflow-y-auto h-full max-h-[70vh] scrollbar-hide transition-all"
      >
        {!tasks || tasks.length === 0 ? (
          <p>No tasks available. Add a new task to get started 🚀</p>
        ) : (
          tasks.map((task) => (
            <div
              key={task._id}
              className="flex items-center justify-between p-3 rounded-md px-6 shadow-md border border-gray-200 hover:shadow-lg transition"
            >
              {/* Left side */}
              <div className="flex flex-col gap-2">
                {/* Checkbox + Title */}
                <div className="flex items-center gap-3">
                  <input
                    checked={task?.status === "completed"}
                    type="checkbox"
                    className="h-5 w-5 text-blue-600 border-gray-300 outline-none rounded cursor-pointer"
                    onChange={(e) => handleCompleteTask(e, task)}
                  />
                  <h2 className="text-lg font-semibold text-black">
                    {task?.title}
                  </h2>
                </div>

                {/* Priority + Deadline */}
                <div className="flex flex-col md:flex-row gap-3 md:items-center md:ml-8">
                  {task?.status === "completed" ? (
                    <h3
                      className={`bg-green-100 text-green-800 px-3 py-0.5 text-sm rounded-md font-medium capitalize`}
                    >
                      {task?.status}
                    </h3>
                  ) : (
                    <>
                      <h3
                        className={`${
                          task?.priority === "high"
                            ? "bg-red-100 text-red-800"
                            : task?.priority === "medium"
                            ? "bg-yellow-100 text-yellow-800"
                            : task?.priority === "low"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-green-100 text-green-800"
                        } px-3 py-0.5 text-sm rounded-md font-medium capitalize`}
                      >
                        {task?.priority}
                      </h3>
                      <h3 className="text-sm text-gray-600">
                        Deadline: {FormatDate(task?.deadLine)}
                      </h3>
                    </>
                  )}
                </div>
              </div>

              {/* Right side (actions) */}
              <div className="flex items-center gap-5 text-gray-400">
                <button
                  className="flex items-center gap-1 hover:text-blue-600 transition cursor-pointer"
                  onClick={() => handleUpdateTask(task)}
                >
                  <SquarePen size={18} />
                  <span className="text-sm font-medium hidden md:block">
                    Edit
                  </span>
                </button>
                <button
                  className="flex items-center gap-1 hover:text-red-600 transition cursor-pointer"
                  onClick={() => handleDeleteTask(task?._id)}
                >
                  <Trash2 size={18} />
                  <span className="text-sm font-medium hidden md:block">
                    Delete
                  </span>
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default TaskContent;
