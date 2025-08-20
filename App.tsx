
import React, { useState, useCallback } from 'react';
import { Clock } from './components/Clock';
import { IdInput } from './components/IdInput';
import { ActionButton } from './components/ActionButton';
import { Alert } from './components/Alert';
import { User, Clock as ClockIcon, LogIn, LogOut } from 'lucide-react';

const App: React.FC = () => {
    const [employeeId, setEmployeeId] = useState<string>('');
    const [error, setError] = useState<string>('');
    const [success, setSuccess] = useState<string>('');

    const WHATSAPP_NUMBER = '966561860808';

    const handleAttendance = useCallback((action: 'in' | 'out') => {
        setError('');
        setSuccess('');

        if (employeeId.length !== 6 || !employeeId.startsWith('40')) {
            setError('Invalid ID. Must be 6 digits and start with 40.');
            return;
        }

        const now = new Date();
        const formattedTime = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true });
        const formattedDate = now.toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' });
        
        const actionText = action === 'in' ? 'Clocked IN' : 'Clocked OUT';

        const message = `*Employee Attendance*\n\nID: ${employeeId}\nStatus: ${actionText}\nDate: ${formattedDate}\nTime: ${formattedTime}`;
        const encodedMessage = encodeURIComponent(message);
        
        const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;

        window.open(url, '_blank');
        
        setSuccess(`Successfully recorded attendance for ID ${employeeId}. Please confirm sending the message in WhatsApp.`);
        setEmployeeId('');

    }, [employeeId]);

    return (
        <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex flex-col items-center justify-center p-4 font-sans">
            <div className="w-full max-w-md bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 space-y-6 transform transition-all hover:scale-105 duration-300">
                <header className="text-center">
                    <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Employee Attendance</h1>
                    <p className="text-gray-500 dark:text-gray-400 mt-2">Real-time clock-in and clock-out system</p>
                </header>
                
                <Clock />
                
                <div className="space-y-4">
                    <IdInput
                        employeeId={employeeId}
                        setEmployeeId={setEmployeeId}
                        setError={setError}
                    />

                    {error && <Alert type="error" message={error} />}
                    {success && <Alert type="success" message={success} />}
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <ActionButton
                        action="in"
                        onClick={() => handleAttendance('in')}
                        disabled={employeeId.length !== 6 || !employeeId.startsWith('40')}
                    >
                        <LogIn className="mr-2 h-5 w-5" /> Clock In
                    </ActionButton>
                    <ActionButton
                        action="out"
                        onClick={() => handleAttendance('out')}
                        disabled={employeeId.length !== 6 || !employeeId.startsWith('40')}
                    >
                        <LogOut className="mr-2 h-5 w-5" /> Clock Out
                    </ActionButton>
                </div>
            </div>
            <footer className="mt-8 text-center text-gray-500 dark:text-gray-400 text-sm">
                <p>&copy; {new Date().getFullYear()} Attendance System. All rights reserved.</p>
            </footer>
        </div>
    );
};

export default App;
