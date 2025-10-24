import React from "react";

export default function Card({ title, desc, action, onClick, badge }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex flex-col">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-base font-semibold">{title}</div>
          <p className="text-sm text-gray-500 mt-1">{desc}</p>
        </div>
        {badge && (
          <span className="text-xs px-2 py-1 rounded-full bg-blue-50 text-blue-700">
            {badge}
          </span>
        )}
      </div>
      {action && (
        <button
          onClick={onClick}
          className="mt-4 self-start text-sm bg-gray-900 text-white px-4 py-2 rounded-xl hover:opacity-90"
        >
          {action}
        </button>
      )}
    </div>
  );
}
