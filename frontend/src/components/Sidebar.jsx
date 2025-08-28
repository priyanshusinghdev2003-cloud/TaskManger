import React, { useState } from "react";
import { Check, Clock9, ClockFading, Grip } from "lucide-react";

function Sidebar({ selected, setSelected }) {
  const menuItems = [
    {
      label: "All",
      icon: (
        <Grip strokeWidth={2.75} className="text-gray-500 hidden md:block" />
      ),
    },
    {
      label: "Pending",
      icon: <Clock9 className="text-gray-500 hidden md:block" />,
    },
    {
      label: "In Progress",
      icon: <ClockFading className="text-gray-500 hidden md:block" />,
    },
    {
      label: "Completed",
      icon: <Check className="text-gray-500 hidden md:block" />,
    },
  ];
  return (
    <div className="w-full md:w-64 bg-[#f9fafb] p-4 md:shadow-md border-r border-gray-200 rounded-xl h-full ">
      <h1 className="text-2xl font-bold mb-6 hidden md:block">Task Manager</h1>
      <div className="flex flex-col gap-2">
        {menuItems.map((item) => (
          <button
            key={item.label}
            onClick={() => setSelected(item.label)}
            className={`flex items-center gap-3 px-3 py-2 rounded-l-lg text-left transition-all cursor-pointer ${
              selected === item.label
                ? "bg-blue-100 text-blue-600 font-medium"
                : "hover:bg-gray-100 text-gray-700"
            }`}
          >
            {item.icon}
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Sidebar;
