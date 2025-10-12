import React from 'react';

interface SectionTitleProps {
    children: React.ReactNode;
    icon?: React.ReactNode;
}

export const SectionTitle: React.FC<SectionTitleProps> = ({ children, icon }) => {
    return (
        <div className="flex items-center space-x-2 mb-3 pb-2 border-b-2 border-gray-800">
            {icon && <span className="text-gray-700">{icon}</span>}
            <h2 className="text-sm font-bold uppercase tracking-wide text-gray-800">
                {children}
            </h2>
        </div>
    );
};

export default SectionTitle;

