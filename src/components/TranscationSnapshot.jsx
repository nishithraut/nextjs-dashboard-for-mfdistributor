'use client';
import { useEffect, useState } from 'react';

export default function TransactionSnapshot() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch('/api/transactions');
        const data = await res.json();
        setStats(data);
      } catch (error) {
        console.error('Error fetching transactions:', error);
      }
    }

    fetchData();
  }, []);

  // If stats not loaded yet
  if (!stats) return <p>Loading...</p>;

  return (
    <div className="bg-white shadow-md rounded-lg p-4 w-full text-gray-900">
      {/* Header */}
      <div className="flex justify-between items-center border-b pb-3">
        <h2 className="text-lg font-semibold text-gray-900">Transaction Snapshot</h2>
        <div className="flex gap-2">
          <button className="px-3 py-1 text-xs border border-gray-300 rounded-md text-gray-700">Online</button>
          <button className="px-3 py-1 text-xs border border-gray-300 rounded-md text-gray-700">Offline</button>
          <button className="px-3 py-1 text-xs border border-gray-300 rounded-md text-gray-700">Today</button>
        </div>
      </div>

      {/* Inflow & Outflow */}
      <div className="grid grid-cols-2 gap-4 mt-4">
        <div className="bg-blue-50 p-4 rounded-lg flex items-center justify-between w-full">
          <div>
            <p className="text-sm text-blue-600">INFLOW</p>
            <h3 className="text-xl font-bold text-gray-900">{stats.inflowInCr} Crore</h3>
            <p className="text-xs text-gray-600">{stats.buyCount} Transactions</p>
          </div>
          <span className="text-3xl text-blue-600">↓</span>
        </div>
        <div className="bg-red-50 p-4 rounded-lg flex items-center justify-between w-full">
          <div>
            <p className="text-sm text-red-600">OUTFLOW</p>
            <h3 className="text-xl font-bold text-gray-900">{stats.outflowInCr} Crore</h3>
            <p className="text-xs text-gray-600">{stats.sellCount} Transactions</p>
          </div>
          <span className="text-3xl text-red-600">↑</span>
        </div>
      </div>

      {/* Status */}
      <div className="mt-4">
        <h3 className="text-sm font-medium text-gray-700 mb-2">Status</h3>
        <div className="flex justify-around">
          <span className="px-4 py-2 bg-green-100 text-green-700 rounded-md text-sm">150 PENDING</span>
          <span className="px-4 py-2 bg-gray-100 text-gray-700 rounded-md text-sm">36 EXPIRED</span>
          <span className="px-4 py-2 bg-red-100 text-red-700 rounded-md text-sm">15 REVERSED</span>
        </div>
      </div>
    </div>
  );
}
