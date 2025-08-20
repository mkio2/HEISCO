
import React from 'react';

interface ActionButtonProps {
    action: 'in' | 'out';
    onClick: () => void;
    disabled: boolean;
    children: React.ReactNode;
}

export const ActionButton: React.FC<ActionButtonProps> = ({ action, onClick, disabled, children }) => {
    const baseClasses = "w-full flex items-center justify-center font-bold py-3 px-4 rounded-lg transition-transform transform hover:-translate-y-1 focus:outline-none focus:ring-4 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none";
    
    const actionClasses = action === 'in'
        ? "bg-green-500 text-white hover:bg-green-600 focus:ring-green-300 dark:focus:ring-green-800"
        : "bg-red-500 text-white hover:bg-red-600 focus:ring-red-300 dark:focus:ring-red-800";

    return (
        <button
            onClick={onClick}
            disabled={disabled}
            className={`${baseClasses} ${actionClasses}`}
        >
            {children}
        </button>
    );
};
