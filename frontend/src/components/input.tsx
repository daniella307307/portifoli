import React from "react";

interface InputProps {
    label?: string;
    type?: string;
    name?: string;
    value?: string | number;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    placeholder?: string;
    error?: string;
    className?: string;
    [key: string]: any;
}

const Input = ({
    label,
    type = "text",
    name,
    value,
    onChange,
    placeholder,
    error,
    className = "",
    ...props
}: InputProps) => {
    return (
        <div className="flex flex-col gap-1">
            {label && (
                <label className="text-sm font-medium text-gray-700">
                    {label}
                </label>
            )}

            <input
                type={type}
                name={name}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                className={`w-full rounded-md border px-6 py-2 text-gray-900 placeholder-gray-400 shadow-sm focus:outline-none focus:ring-2focus:ring-blue-500 ${error ? "border-red-500" : "border-gray-300"}`}
                {...props}
            />

            {error && (
                <span className="text-xs text-red-500">
                    {error}
                </span>
            )}
        </div>
    );
};

export default Input;
