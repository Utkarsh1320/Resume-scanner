import { FileText, BarChart3, Settings, HelpCircle, Plus, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { Link } from "react-router-dom"

interface SidebarProps {
    onClose?: () => void;
    onCreateResume?: () => void;
}

export function Sidebar({ onClose, onCreateResume }: SidebarProps) {
    const [activeTab, setActiveTab] = useState('dashboard');

    const handleTabClick = (tab: string) => {
        setActiveTab(tab);
        // Close sidebar on mobile after navigation
        if (onClose) {
            onClose();
        }
    };

    const handleCreateResume = () => {
        if (onCreateResume) {
            onCreateResume();
        }
    };
    return (
        <aside className="w-full h-full bg-white flex flex-col">
            <div className="p-4 lg:p-6 flex-1 overflow-y-auto">
                {/* Mobile Header */}
                <div className="flex items-center justify-between mb-6 lg:hidden">
                    <div className="flex items-center space-x-3">
                        <div className="h-8 w-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-sm">RA</span>
                        </div>
                        <div>
                            <h1 className="text-lg font-bold text-slate-800">ResumeAI</h1>
                            <p className="text-xs text-slate-500">AI-Powered</p>
                        </div>
                    </div>
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={onClose}
                        className="lg:hidden"
                    >
                        <X className="h-5 w-5" />
                    </Button>
                </div>

                {/* Quick Actions */}
                <div className="mb-6 lg:mb-8">
                    <h3 className="text-xs lg:text-sm font-semibold text-slate-600 uppercase tracking-wide mb-3 lg:mb-4">Quick Actions</h3>
                    <div className="space-y-2 lg:space-y-3">
                        <Button
                            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-medium shadow-md hover:shadow-lg transition-all duration-200 text-sm lg:text-base"
                            onClick={handleCreateResume}
                        >
                            <Plus className="mr-2 h-3 w-3 lg:h-4 lg:w-4" />
                            Tailor Resume
                        </Button>

                    </div>
                </div>

                {/* Navigation Menu */}
                <div className="mb-6 lg:mb-8">
                    <h3 className="text-xs lg:text-sm font-semibold text-slate-600 uppercase tracking-wide mb-3 lg:mb-4">Navigation</h3>
                    <nav className="space-y-1 lg:space-y-2">
                        <Link to="/dashboard" className="block">
                            <Button
                                variant="ghost"
                                className={`w-full justify-start transition-all duration-200 text-sm lg:text-base ${activeTab === 'dashboard'
                                    ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-600 font-semibold shadow-sm'
                                    : 'text-slate-700 hover:bg-blue-50 hover:text-blue-700 hover:translate-x-1'
                                    }`}
                                onClick={() => handleTabClick('dashboard')}
                            >
                                <BarChart3 className={`mr-2 lg:mr-3 h-3 w-3 lg:h-4 lg:w-4 transition-transform duration-200 ${activeTab === 'dashboard' ? 'text-blue-600 scale-110' : ''
                                    }`} />
                                Dashboard
                            </Button>
                        </Link>
                        <Link to="/dashboard/my-resumes" className="block">
                            <Button
                                variant="ghost"
                                className={`w-full justify-start transition-all duration-200 text-sm lg:text-base ${activeTab === 'resumes'
                                    ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-600 font-semibold shadow-sm'
                                    : 'text-slate-700 hover:bg-blue-50 hover:text-blue-700 hover:translate-x-1'
                                    }`}
                                onClick={() => handleTabClick('resumes')}
                            >
                                <FileText className={`mr-2 lg:mr-3 h-3 w-3 lg:h-4 lg:w-4 transition-transform duration-200 ${activeTab === 'resumes' ? 'text-blue-600 scale-110' : ''
                                    }`} />
                                My Resumes
                            </Button>
                        </Link>
                        <Link to="/dashboard/settings" className="block">
                            <Button
                                variant="ghost"
                                className={`w-full justify-start transition-all duration-200 text-sm lg:text-base ${activeTab === 'settings'
                                    ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-600 font-semibold shadow-sm'
                                    : 'text-slate-700 hover:bg-blue-50 hover:text-blue-700 hover:translate-x-1'
                                    }`}
                                onClick={() => handleTabClick('settings')}
                            >
                                <Settings className={`mr-2 lg:mr-3 h-3 w-3 lg:h-4 lg:w-4 transition-transform duration-200 ${activeTab === 'settings' ? 'text-blue-600 scale-110' : ''
                                    }`} />
                                Settings
                            </Button>
                        </Link>
                        <Link to="/dashboard/help" className="block">
                            <Button
                                variant="ghost"
                                className={`w-full justify-start transition-all duration-200 text-sm lg:text-base ${activeTab === 'help'
                                    ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-600 font-semibold shadow-sm'
                                    : 'text-slate-700 hover:bg-blue-50 hover:text-blue-700 hover:translate-x-1'
                                    }`}
                                onClick={() => handleTabClick('help')}
                            >
                                <HelpCircle className={`mr-2 lg:mr-3 h-3 w-3 lg:h-4 lg:w-4 transition-transform duration-200 ${activeTab === 'help' ? 'text-blue-600 scale-110' : ''
                                    }`} />
                                Help & Support
                            </Button>
                        </Link>
                    </nav>
                </div>

                {/* Stats Section */}
                <div className="bg-gradient-to-r from-slate-50 to-blue-50 rounded-xl p-3 lg:p-4 border border-slate-200">
                    <h4 className="text-xs lg:text-sm font-semibold text-slate-700 mb-2 lg:mb-3">Your Progress</h4>
                    <div className="space-y-2 lg:space-y-3">
                        <div className="flex justify-between items-center">
                            <span className="text-xs lg:text-sm text-slate-600">Resumes Created</span>
                            <span className="text-xs lg:text-sm font-semibold text-blue-600">0</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-xs lg:text-sm text-slate-600">Optimized</span>
                            <span className="text-xs lg:text-sm font-semibold text-green-600">0</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-xs lg:text-sm text-slate-600">Avg. Match Score</span>
                            <span className="text-xs lg:text-sm font-semibold text-purple-600">0%</span>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="mt-6 lg:mt-8 pt-4 lg:pt-6 border-t border-slate-200">
                    <div className="text-center">
                        <p className="text-xs text-slate-500 mb-2">Need help getting started?</p>
                        <Button variant="outline" size="sm" className="text-xs">
                            View Tutorial
                        </Button>
                    </div>
                </div>
            </div>
        </aside>
    )
}
