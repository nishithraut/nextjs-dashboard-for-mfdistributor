"use client";

import { useState } from "react";
import toast from "react-hot-toast";

export default function Todos() {
  const [reminded, setReminded] = useState({});

  const birthdayAlerts = [
    { id: 1, text: "Ramesh Shankar’s birthday is tomorrow" },
    { id: 2, text: "Dinesh Kumar’s birthday is tomorrow" },
  ];

  const pendingTransactions = [
    { id: 3, text: "Tisha Saini’s pending Switch Transaction" },
    { id: 4, text: "S.K. Paul’s pending Redemption Transaction" },
  ];

  const handleWish = (name) => {
    toast.success(`Wished ${name}! 🎉`);
  };

  const handleRemind = (id) => {
    setReminded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleRemindAll = () => {
    setReminded((prev) => {
      const newState = { ...prev };
      pendingTransactions.forEach((t) => {
        newState[t.id] = !Object.values(prev).every(Boolean);
      });
      return newState;
    });
  };

  return (
    <div className="bg-white shadow-md rounded-lg p-4 w-full text-gray-900">
      {/* Header */}
      <div className="flex justify-between items-center border-b pb-2">
        <h2 className="text-lg font-semibold text-gray-900">To-Do’s</h2>
        <span className="bg-red-500 text-white text-xs rounded-full px-2">
          {birthdayAlerts.length + pendingTransactions.length}
        </span>
      </div>

      {/* Birthday Alerts */}
      <div className="mt-2">
        <div className="flex justify-between items-center mb-1">
          <h3 className="text-sm font-medium text-blue-700">Birthday Alerts</h3>
          <button
            className="text-blue-600 text-xs font-medium hover:underline"
            onClick={() => birthdayAlerts.forEach((b) => handleWish(b.text))}
          >
            Wish All
          </button>
        </div>
        <div className="text-sm">
          {birthdayAlerts.map((b) => (
            <div
              key={b.id}
              className="flex justify-between items-center border-b py-1.5 text-gray-700"
            >
              <span>{b.text}</span>
              <button
                className="text-blue-600 border border-blue-600 text-xs px-2 py-0.5 rounded hover:bg-blue-50 transition"
                onClick={() => handleWish(b.text)}
              >
                Wish Now
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Pending Transactions */}
      <div className="mt-3">
        <div className="flex justify-between items-center mb-1">
          <h3 className="text-sm font-medium text-blue-700">
            Pending Transactions
          </h3>
          <button
            className="text-blue-600 text-xs font-medium hover:underline"
            onClick={handleRemindAll}
          >
            Remind All
          </button>
        </div>
        <div className="text-sm">
          {pendingTransactions.map((t) => (
            <div
              key={t.id}
              className="flex justify-between items-center border-b py-1.5 text-gray-700"
            >
              <span
                className={
                  reminded[t.id] ? "line-through text-gray-400" : undefined
                }
              >
                {t.text}
              </span>
              <button
                className="text-blue-600 border border-blue-600 text-xs px-2 py-0.5 rounded hover:bg-blue-50 transition"
                onClick={() => handleRemind(t.id)}
              >
                {reminded[t.id] ? "Reminded ✓" : "Remind"}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
