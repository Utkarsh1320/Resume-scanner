import React from 'react';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface DeleteButtonProps {
    onClick: () => void;
    size?: 'sm' | 'md';
}

export const DeleteButton: React.FC<DeleteButtonProps> = ({
    onClick,
    size = 'sm'
}) => {
    const sizeClasses = {
        sm: 'h-5 w-5',
        md: 'h-6 w-6'
    };

    return (
        <Button
            onClick={onClick}
            variant="ghost"
            size="sm"
            className={`${sizeClasses[size]} p-0 text-red-500 hover:text-red-700 hover:bg-red-50`}
        >
            <X className={sizeClasses[size]} />
        </Button>
    );
};

export default DeleteButton;

