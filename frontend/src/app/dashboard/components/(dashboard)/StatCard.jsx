"use client";
import React from "react";

const StatCard = ({ stat }) => {
  const IconComponent = stat.icon;

  return (
    <div className="bg-white rounded-lg shadow p-4 lg:p-6 flex flex-col items-center text-center">
      <div
        className={`${stat.bgColor} w-10 h-10 lg:w-12 lg:h-12 rounded-full flex items-center justify-center mb-3 lg:mb-4`}
      >
        <IconComponent className={`${stat.iconColor} w-5 h-5 lg:w-6 lg:h-6`} />
      </div>
      <h3
        className={`text-xl lg:text-2xl font-bold ${stat.countColor} mb-1 lg:mb-2`}
      >
        {stat.count}
      </h3>
      <p className="text-[#7b838f] font-semibold text-xs lg:text-sm">
        {stat.label}
      </p>
    </div>
  );
};

export default React.memo(StatCard);
