import { User, Lock, Eye } from "lucide-react"

interface SettingsTabsProps {
    activeTab: 'personal' | 'password' | 'privacy';
    onTabChange: (tab: 'personal' | 'password' | 'privacy') => void;
}

export const SettingsTabs: React.FC<SettingsTabsProps> = ({ activeTab, onTabChange }) => {
    const tabs = [
        { id: 'personal', label: 'Personal Information', icon: User },
        { id: 'password', label: 'Change Password', icon: Lock },
        { id: 'privacy', label: 'Privacy & Security', icon: Eye }
    ] as const;

    return (
        <div className="mb-8">
            <div className="flex space-x-1 bg-slate-100 p-1 rounded-lg">
                {tabs.map((tab) => {
                    const Icon = tab.icon;
                    return (
                        <button
                            key={tab.id}
                            onClick={() => onTabChange(tab.id)}
                            className={`flex-1 flex items-center justify-center space-x-2 px-4 py-3 rounded-md transition-all duration-200 ${activeTab === tab.id
                                ? 'bg-white text-blue-600 shadow-sm font-medium'
                                : 'text-slate-600 hover:text-slate-800 hover:bg-white/50'
                                }`}
                        >
                            <Icon className="h-4 w-4" />
                            <span className="text-sm">{tab.label}</span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
};
