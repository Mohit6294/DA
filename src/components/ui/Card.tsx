import React from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = "",
  hover = true,
}) => {
  const hoverClass = hover
    ? "hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
    : "";

  return (
    <div
      className={`bg-white dark:bg-gray-900 rounded-lg shadow-md p-6 ${hoverClass} ${className}`}
    >
      {children}
    </div>
  );
};
