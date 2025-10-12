import React from 'react';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface AddButtonProps {
    onClick: () => void;
    label?: string;
    size?: 'sm' | 'md' | 'lg';
    variant?: 'default' | 'outline' | 'ghost';
}

export const AddButton: React.FC<AddButtonProps> = ({
    onClick,
    label,
    size = 'sm',
    variant = 'outline'
}) => {
    const sizeClasses = {
        sm: 'h-7 text-xs',
        md: 'h-9 text-sm',
        lg: 'h-10 text-base'
    };

    return (
        <Button
            onClick={onClick}
            variant={variant}
            size="sm"
            className={`${sizeClasses[size]} border-dashed border-blue-400 text-blue-600 hover:bg-blue-50 hover:border-blue-500`}
        >
            <Plus className="h-3 w-3 mr-1" />
            {label || 'Add'}
        </Button>
    );
};

export default AddButton;

