"use client";
import React from "react";
import { Calendar } from "lucide-react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const MonthlyReportChart = ({ monthlyData }) => (
  <div className="bg-[#ffffff] rounded-lg shadow p-4 lg:p-6 flex flex-col justify-between h-full">
    <div className="flex items-center gap-2 mb-3 lg:mb-4">
      <div className="p-2 bg-green-100 rounded-full">
        <Calendar className="w-4 h-4 lg:w-5 lg:h-5 text-[#10b981]" />
      </div>
      <h2 className="text-[#1f2937] text-base lg:text-lg font-semibold">
        Monthly Report
      </h2>
    </div>
    <h2 className="text-[#9599a2] text-xs lg:text-sm font-semibold text-center mb-2">
      Montly Report
    </h2>
    <ResponsiveContainer width="100%" height={250}>
      <LineChart data={monthlyData}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
        <XAxis
          dataKey="month"
          tick={{ fontSize: 11, fill: "#999999" }}
          stroke="#999999"
        />
        <YAxis
          domain={[0, 1]}
          ticks={[0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1]}
          tick={{ fontSize: 11, fill: "#999999" }}
          stroke="#999999"
        />
        <Tooltip />
        <Line
          type="monotone"
          dataKey="value"
          stroke="#3b82f6"
          strokeWidth={2}
          dot={{ fill: "#3b82f6", r: 3 }}
        />
      </LineChart>
    </ResponsiveContainer>
  </div>
);

export default React.memo(MonthlyReportChart);
