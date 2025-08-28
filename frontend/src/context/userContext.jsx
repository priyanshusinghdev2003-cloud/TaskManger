import React, { createContext, useState, useEffect } from "react";
import axios from "axios";

export const UserContext = createContext({
  user: null,
});

const UserContextProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [editTask, setEditTask] = useState(null);

  const loginUser = async ({ email, password }) => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/v1/users/login",
        {
          email,
          password,
        },
        { withCredentials: true }
      );
      setUser(res.data);
    } catch (error) {
      console.error("Failed to fetch user:", error);
    }
  };
  const logout = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/v1/users/logout",
        {},
        { withCredentials: true }
      );
      setUser(null);
    } catch (error) {
      console.error("Failed to fetch user:", error);
    }
  };
  const registerUser = async ({ email, password, username }) => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/v1/users",
        {
          email,
          password,
          username,
        },
        { withCredentials: true }
      );
      setUser(res.data);
    } catch (error) {
      console.error("Failed to fetch user:", error);
    }
  };
  const getTasks = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/v1/tasks", {
        withCredentials: true,
      });
      setTasks(res.data?.tasks);
    } catch (error) {
      console.error("Failed to fetch user:", error);
    }
  };

  const fetchUser = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/v1/users/me", {
        withCredentials: true,
      });
      setUser(res.data);
    } catch (error) {
      console.error("Failed to fetch user:", error);
    }
  };
  const addTask = async ({ title, description, priority, deadLine }) => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/v1/tasks",
        {
          title,
          description,
          priority,
          deadLine,
        },
        {
          withCredentials: true,
        }
      );
      return res;
    } catch (error) {
      console.error("Failed to fetch user:", error);
    }
  };
  const deleteTask = async ({ id }) => {
    try {
      const res = await axios.delete(
        `http://localhost:5000/api/v1/tasks/deleteTask/${id}`,

        {
          withCredentials: true,
        }
      );
      return res;
    } catch (error) {
      console.error("Failed to fetch user:", error);
    }
  };
  const UpdateTask = async ({ updatedTask, id }) => {
    const { title, description, priority, status, deadLine } = updatedTask;
    try {
      const res = await axios.put(
        `http://localhost:5000/api/v1/tasks/updateTask/${id}`,
        {
          title,
          description,
          priority,
          status,
          deadLine,
        },
        {
          withCredentials: true,
        }
      );
      return res;
    } catch (error) {
      console.error("Failed to fetch user:", error);
    }
  };

  const refetch = async () => {
    getTasks();
  };

  useEffect(() => {
    if (!user) {
      fetchUser();
    }
  }, []);

  return (
    <UserContext.Provider
      value={{
        user,
        setUser,
        loginUser,
        tasks,
        setTasks,
        getTasks,
        addTask,
        refetch,
        deleteTask,
        editTask,
        setEditTask,
        UpdateTask,
        logout,
        registerUser,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export default UserContextProvider;
