import React from "react";
import { twMerge } from "tailwind-merge";

const Input = ({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  name,
  icon: Icon,
  className,
  required,
}) => {
  return (
    <div className={twMerge("flex flex-col gap-1.5", className)}>
      {label && (
        <label className="text-sm font-medium text-gray-700">{label}</label>
      )}
      <div className="relative">
        {Icon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
            <Icon size={20} />
          </div>
        )}
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          className={twMerge(
            "w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#F08A5D] focus:ring-2 focus:ring-orange-100 outline-none transition-all placeholder:text-gray-400",
            Icon && "pl-10",
          )}
        />
      </div>
    </div>
  );
};

export default Input;
