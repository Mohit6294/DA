import React from "react";
import { Service } from "@/types";
import { Card } from "./Card";

interface ServiceCardProps {
  service: Service;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  return (
    <Card>
      <div className={`text-4xl mb-4`}>{service.icon}</div>
      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
        {service.title}
      </h3>
      <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">
        {service.description}
      </p>
      <ul className="space-y-2">
        {service.features.slice(0, 3).map((feature, idx) => (
          <li key={idx} className="flex items-center text-sm text-gray-600 dark:text-gray-400">
            <span className="inline-block w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></span>
            {feature}
          </li>
        ))}
      </ul>
      {service.features.length > 3 && (
        <p className="text-xs text-blue-600 mt-3 font-semibold">
          +{service.features.length - 3} more features
        </p>
      )}
    </Card>
  );
};
