
import React from 'react';
import { User } from 'lucide-react';

interface IdInputProps {
    employeeId: string;
    setEmployeeId: (id: string) => void;
    setError: (error: string) => void;
}

export const IdInput: React.FC<IdInputProps> = ({ employeeId, setEmployeeId, setError }) => {
    
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        // Allow only numbers and limit to 6 digits
        if (/^\d*$/.test(value) && value.length <= 6) {
            setEmployeeId(value);
            if (value.length > 0) {
              setError('');
            }
        }
    };

    return (
        <div>
            <label htmlFor="employeeId" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Employee ID
            </label>
            <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-gray-400" />
                </div>
                <input
                    type="text"
                    id="employeeId"
                    name="employeeId"
                    value={employeeId}
                    onChange={handleChange}
                    placeholder="e.g., 401234"
                    maxLength={6}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white bg-gray-50 dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    autoComplete="off"
                />
            </div>
        </div>
    );
};
