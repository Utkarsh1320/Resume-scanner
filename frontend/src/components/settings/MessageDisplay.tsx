import { CheckCircle, AlertCircle } from "lucide-react"

interface MessageDisplayProps {
    message: { type: 'success' | 'error'; text: string } | null;
}

export const MessageDisplay: React.FC<MessageDisplayProps> = ({ message }) => {
    if (!message) return null;

    return (
        <div className={`mb-6 p-4 rounded-lg flex items-center space-x-2 ${message.type === 'success'
            ? 'bg-green-50 border border-green-200 text-green-800'
            : 'bg-red-50 border border-red-200 text-red-800'
            }`}>
            {message.type === 'success' ? (
                <CheckCircle className="h-5 w-5" />
            ) : (
                <AlertCircle className="h-5 w-5" />
            )}
            <span>{message.text}</span>
        </div>
    );
};
