import React, { useContext, useState } from "react";
import Login from "./components/Login";
import { UserContext } from "./context/userContext";
import Register from "./components/Register";
import Sidebar from "./components/Sidebar";
import TaskContent from "./components/TaskContent";
import AddNewTask from "./components/AddNewTask";
import { Toaster } from "react-hot-toast";
import UpdateTask from "./components/UpdateTask";
import { LogOut, LogIn } from "lucide-react";

function App() {
  const { user, editTask, setEditTask, logout } = useContext(UserContext);
  const [loginForm, setLoginForm] = useState(false);
  const [RegisterForm, setRegisterForm] = useState(false);
  const [addTaskForm, setAddTaskForm] = useState(false);
  const [selected, setSelected] = useState("All");
  const handleLogout = async () => {
    logout();
  };
  return (
    <div className=" h-dvh w-dvw relative bg-[#f9fafb] md:overflow-auto overflow-x-hidden">
      <div className="md:hidden shadow-md flex items-center justify-between p-2">
        <h1 className="text-2xl font-bold text-gray-700 ml-2">Task Manager</h1>
        <p className="text-gray-600 mr-2 cursor-pointer bg-gray-300 p-1 rounded-full">
          {user ? (
            <LogOut onClick={() => handleLogout()} />
          ) : (
            <LogIn onClick={() => setLoginForm(true)}></LogIn>
          )}
        </p>
      </div>
      <Toaster position="top-right" reverseOrder={false} />
      {!user && loginForm && (
        <Login setLoginForm={setLoginForm} setRegisterForm={setRegisterForm} />
      )}
      {!user && RegisterForm && (
        <Register
          setLoginForm={setLoginForm}
          setRegisterForm={setRegisterForm}
        />
      )}
      {user && addTaskForm && <AddNewTask setAddTaskForm={setAddTaskForm} />}
      {user && editTask && (
        <UpdateTask editTask={editTask} setEditTask={setEditTask} />
      )}

      <div className="pt-10 flex flex-col   px-10 h-full  md:flex-row items-center gap-2 md:gap-0 ">
        <Sidebar selected={selected} setSelected={setSelected} />
        <TaskContent
          setAddTaskForm={setAddTaskForm}
          addTaskForm={addTaskForm}
          selected={selected}
        />
      </div>
    </div>
  );
}

export default App;
