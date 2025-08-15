'use client';
import React, { useEffect, useState } from "react";

export default function MarketIndices() {
  const [indices, setIndices] = useState([]);

  useEffect(() => {
    fetch("/api/discount")
      .then((res) => res.json())
      .then((data) => setIndices(data));
  }, []);

  const indexImages = {
    NSE: "/nse.png",
    BSE: "/bse.png",
  };

  return (
    <div className="bg-white shadow rounded-lg p-6 flex-1 min-h-[342px] flex flex-col justify-center items-center">
      {indices.map((item, idx) => (
        <>
          <div className="flex items-center justify-center py-4 gap-4">
            {/* Index Logo */}
            <img
              src={indexImages[item.name]}
              alt={item.name}
              className="w-12 h-12 object-contain"
            />

            <div className="flex flex-col items-center">
              <p className="font-semibold text-gray-800 text-lg">{item.name}</p>
              <p className="text-xl font-bold text-gray-900">{item.value}</p>
              <p
                className={`text-sm ${
                  item.isUp ? "text-green-500" : "text-red-500"
                }`}
              >
                {item.change}
              </p>
            </div>
          </div>

          {idx < indices.length - 1 && (
            <hr className="border-black w-full my-2" />
          )}
        </>
      ))}
    </div>
  );
}
