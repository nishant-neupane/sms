"use client";
import { Calendar, ChartNoAxesColumn } from "lucide-react";
import React from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const DailyReportChart = ({ dailyData }) => {
  const yTicks = [
    -1, -0.9, -0.8, -0.7, -0.6, -0.5, -0.4, -0.3, -0.2, -0.1, 0, 0.1, 0.2, 0.3,
    0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1,
  ];

  return (
    <div className="bg-[#ffffff] rounded-lg shadow p-4 lg:p-6">
      <div className="flex items-center gap-2 mb-3 lg:mb-4">
        <div className="p-2 bg-[#DBEAFE] rounded-full">
          <ChartNoAxesColumn
            className="w-5 h-5 lg:w-5 lg:h-5 border rounded-md p-0.5 text-[#2563EB]"
            strokeWidth={2}
          />
        </div>
        <h2 className="text-[#1f2937] text-base lg:text-lg font-semibold">
          Daily Report
        </h2>
      </div>

      <h2 className="text-[#9599a2] text-xs lg:text-sm font-semibold text-center mb-2">
        Daily Report
      </h2>

      <div className="flex justify-center items-center gap-3 lg:gap-4 mb-3 lg:mb-4 text-xs lg:text-sm">
        <div className="flex items-center gap-2">
          <div className="w-8 h-3 bg-[#3b82f6]"></div>
          <span className="text-[#6b7280]">SMS Count</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-8 h-3 bg-[#ec4899]"></div>
          <span className="text-[#6b7280]">SMS Length</span>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={dailyData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis
            dataKey="date"
            tick={{ fontSize: 11, fill: "#999999" }}
            stroke="#999999"
          />
          <YAxis
            tick={{ fontSize: 11, fill: "#999999" }}
            stroke="#999999"
            ticks={yTicks}
            domain={[-1, 1]}
          />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="smsCount"
            stroke="#3b82f6"
            strokeWidth={2}
            dot={{ fill: "#3b82f6", r: 3 }}
            connectNulls
          />
          <Line
            type="monotone"
            dataKey="smsLength"
            stroke="#ec4899"
            strokeWidth={2}
            dot={{ fill: "#ec4899", r: 3 }}
            connectNulls
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default React.memo(DailyReportChart);
