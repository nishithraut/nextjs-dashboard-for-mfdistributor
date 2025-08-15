"use client";

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

const pieData = [
  { name: "Emails", value: 12 },
  { name: "Social Media", value: 18 },
  { name: "Whatsapp", value: 70 },
];

const COLORS = ["#29b6f6", "#1976d2", "#0d47a1"];

const lineData = [
  { name: "MON", emails: 500, social: 800, whatsapp: 1000 },
  { name: "TUE", emails: 1200, social: 900, whatsapp: 1500 },
  { name: "WED", emails: 1000, social: 2000, whatsapp: 1800 },
  { name: "THU", emails: 1500, social: 2500, whatsapp: 2000 },
  { name: "FRI", emails: 1800, social: 2700, whatsapp: 3000 },
  { name: "SAT", emails: 2000, social: 3000, whatsapp: 4000 },
];

export default function LeadsOverview() {
  return (
    <div className="bg-white shadow rounded-lg text-gray-900 p-2">
      {/* Header*/}
      <div className="flex items-center justify-between border-b">
        <h2 className="px-4 py-2  font-bold text-black-800">Leads Overview</h2>
        <div className="flex">
          <button className="px-4 py-2 text-sm font-medium   text-blue-800">
            Channels
          </button>
          <button className="px-4 py-2 text-sm font-medium text-gray-500 hover:text-gray-700">
            Investment type
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col md:flex-row">
        {/* Pie chart */}
        <div className="flex-1 p-4 flex flex-col items-center">
          <h3 className="font-semibold mb-2">Channels</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                cx="50%"
                cy="50%"
                outerRadius={70}
                label={({ value }) => `${value}%`}
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          {/* Legend */}
          <div className="flex justify-around w-full mt-2 text-sm">
            {pieData.map((entry, index) => (
              <div key={index} className="flex items-center gap-1">
                <span
                  className="w-3 h-3 inline-block rounded-sm"
                  style={{ backgroundColor: COLORS[index] }}
                ></span>
                {entry.name}
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="hidden md:block w-px bg-gray-300 my-4"></div>

        {/* Line chart */}
        <div className="flex-1 p-4 flex flex-col">
          <h3 className="font-semibold mb-2">Prospect Comparison</h3>
          <div className="bg-gray-100 text-center text-2xl font-bold py-2 mb-2">
            6,000
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <LineChart
              data={lineData}
              margin={{ top: 10, right: 20, left: 0, bottom: 0 }}
            >
              <CartesianGrid stroke="#e0e0e0" strokeDasharray="3 3" />
              <XAxis
                dataKey="name"
                tick={{ fontSize: 11 }}
                axisLine={{ stroke: "#ccc" }}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 11 }}
                axisLine={{ stroke: "#ccc" }}
                tickLine={false}
              />
              <Tooltip />
              <Legend verticalAlign="bottom" height={20} iconType="circle" />
              <Line type="monotone" dataKey="emails" stroke={COLORS[0]} strokeWidth={2} />
              <Line type="monotone" dataKey="social" stroke={COLORS[1]} strokeWidth={2} />
              <Line type="monotone" dataKey="whatsapp" stroke={COLORS[2]} strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
