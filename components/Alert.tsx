
import React from 'react';
import { AlertCircle, CheckCircle } from 'lucide-react';

interface AlertProps {
    type: 'success' | 'error';
    message: string;
}

export const Alert: React.FC<AlertProps> = ({ type, message }) => {
    const isError = type === 'error';

    const baseClasses = "p-4 rounded-md flex items-center text-sm font-medium";
    const typeClasses = isError 
        ? "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300"
        : "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300";

    return (
        <div className={`${baseClasses} ${typeClasses}`} role="alert">
            {isError 
                ? <AlertCircle className="w-5 h-5 mr-3 flex-shrink-0" />
                : <CheckCircle className="w-5 h-5 mr-3 flex-shrink-0" />
            }
            <span>{message}</span>
        </div>
    );
};
