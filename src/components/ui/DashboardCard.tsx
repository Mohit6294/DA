import React from "react";
import { Dashboard } from "@/types";
import { Card } from "./Card";

interface DashboardCardProps {
  dashboard: Dashboard;
}

export const DashboardCard: React.FC<DashboardCardProps> = ({ dashboard }) => {
  return (
    <Card className="overflow-hidden">
      <div className="relative h-48 mb-4 -mx-6 -mt-6 bg-gray-200 dark:bg-gray-800">
        <img
          src={dashboard.image}
          alt={dashboard.title}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white">
            {dashboard.title}
          </h3>
          <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-200 text-xs rounded-full font-semibold">
            {dashboard.category}
          </span>
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-300">
          {dashboard.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {dashboard.tools.map((tool, idx) => (
            <span
              key={idx}
              className="px-2.5 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-xs rounded"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    </Card>
  );
};
