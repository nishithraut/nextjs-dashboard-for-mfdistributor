'use client';

import React, { useState } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Sector } from "recharts";
import Link from "next/link";

//  chart data
const data = [
  { name: "Cash", value: 25, color: "#072b8c" },
  { name: "Equity", value: 45, color: "#0088FE" },
  { name: "Debt", value: 30, color: "#141351" },
];

// 5 schemes data
const topSchemes = [
  { name: "HDFC Equity Fund", change: "1.2%" },
  { name: "HDFC Arbitrage Fund", change: "2.1%" },
  { name: "HDFC Balanced Fund", change: "1.7%" },
  { name: "HDFC Capital Builder Fund", change: "1.0%" },
  { name: "HDFC Core By Satellite Fund", change: "2.6%" },
];

// function to render active slice
const renderActiveShape = (props) => {
  const RADIAN = Math.PI / 180;
  const { cx, cy, midAngle, innerRadius, outerRadius, startAngle, endAngle, fill, payload, percent, value } = props;
  const sin = Math.sin(-RADIAN * midAngle);
  const cos = Math.cos(-RADIAN * midAngle);
  const sx = cx + (outerRadius + 10) * cos;
  const sy = cy + (outerRadius + 10) * sin;
  const mx = cx + (outerRadius + 30) * cos;
  const my = cy + (outerRadius + 30) * sin;
  const ex = mx + (cos >= 0 ? 1 : -1) * 22;
  const ey = my;
  const textAnchor = cos >= 0 ? "start" : "end";

  return (
    <g>
      <text x={cx} y={cy} dy={8} textAnchor="middle" fill={fill} fontWeight="bold">
        {payload.name}
      </text>
      <Sector
        cx={cx}
        cy={cy}
        innerRadius={innerRadius}
        outerRadius={outerRadius + 10}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
      />
      <path d={`M${sx},${sy}L${mx},${my}L${ex},${ey}`} stroke={fill} fill="none" />
      <circle cx={ex} cy={ey} r={2} fill={fill} stroke="none" />
      <text x={ex + (cos >= 0 ? 1 : -1) * 12} y={ey} textAnchor={textAnchor} fill="#333">{`₹${value} Cr`}</text>
      <text x={cx} y={cy + 20} textAnchor="middle" fill="#555" fontSize={12}>{`${(percent * 100).toFixed(2)}%`}</text>
    </g>
  );
};

export default function AssetsUnderManagement() {
  const [activeIndex, setActiveIndex] = useState(0);
  const onPieEnter = (_, index) => setActiveIndex(index);

  return (
    <div className="bg-white shadow rounded-lg p-4 flex flex-col gap-4">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-semibold text-gray-900">Assets Under Management</h2>
        <button className="px-2 py-1 border rounded text-gray-700 text-sm">Today</button>
      </div>

      <hr className="border-gray-300 w-full my-2" />

      {/* cards */}
      <div className="flex flex-wrap gap-4">
        {/* chart + Top Schemes Card */}
        <div className="border border-gray-300 rounded-lg p-4 flex flex-row gap-6 flex-[2_2_0%] min-w-[450px]">
          {/* pie Chart */}
          <div className="flex flex-col items-center justify-center w-[180px]">
            <ResponsiveContainer width={150} height={150}>
              <PieChart>
                <Pie
                  activeIndex={activeIndex}
                  activeShape={renderActiveShape}
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={70}
                  dataKey="value"
                  onMouseEnter={onPieEnter}
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>

            {/* abels */}
            <div className="flex justify-center gap-4 mt-2 text-sm font-medium text-gray-900">
              {data.map((item, idx) => (
                <div key={idx} className="flex items-center gap-1">
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></span>
                  <span>{item.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* equity  */}
          <div className="flex-1 text-sm text-gray-800 px-2">
            <p className="font-semibold text-gray-900">Equity</p>
            <p className="text-lg font-bold">₹ 5.5 Crore</p>

            <div className="mt-2">
              <p className="font-medium">Top 5 Schemes</p>
              <div className="grid grid-cols-[1fr_auto] gap-x-4 mt-1 text-gray-900 text-sm">
                <p className="font-semibold">Scheme</p>
                <p className="font-semibold text-right">Change</p>
                {topSchemes.map((scheme, idx) => (
                  <>
                    <Link
                      href={`/investors?scheme=${encodeURIComponent(scheme.name)}`}
                      className="truncate text-gray-900 hover:underline"
                    >
                      {scheme.name}
                    </Link>
                    <p className="text-gray-700 text-right">{scheme.change}</p>
                  </>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/*card*/}
        <div className="border border-gray-300 rounded-lg p-4 bg-gray-50 flex-1 flex flex-col justify-center items-center text-gray-900 min-w-[250px]">
          <div className="text-center">
            <p className="font-medium">Yesterday's Sales</p>
            <p className="text-lg font-bold">₹ 50,234</p>
            <p className="text-green-600 text-xs">(1.0%)</p>
          </div>

          <div className="text-center mt-4">
            <p className="font-medium">Today's AUM's</p>
            <p className="text-lg font-bold">₹ 20.45Cr</p>
          </div>
        </div>
      </div>
    </div>
  );
}
