import { Bell, User, LogOut, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useDispatch } from 'react-redux'
import type { AppDispatch } from '@/store/store'
import { logoutUser } from '@/store/slice/authSlice'

interface DashboardHeaderProps {
    onMenuClick?: () => void;
}

export function DashboardHeader({ onMenuClick }: DashboardHeaderProps) {
    const dispatch = useDispatch<AppDispatch>();

    const handleLogout = async () => {
        try {
            await dispatch(logoutUser()).unwrap();
        } catch (error) {
            console.error('Logout failed:', error);
        }
    };

    return (
        <header className="bg-white/80 backdrop-blur-sm border-b border-slate-200 shadow-sm flex-shrink-0">
            <div className="flex items-center justify-between px-4 lg:px-6 py-3 lg:py-4">
                {/* Left Section - Logo & Menu */}
                <div className="flex items-center space-x-3 lg:space-x-4">
                    {/* Mobile Menu Button */}
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={onMenuClick}
                        className="lg:hidden"
                    >
                        <Menu className="h-5 w-5 text-slate-600" />
                    </Button>

                    {/* Logo */}
                    <div className="flex items-center space-x-2 lg:space-x-3">
                        <div className="h-6 w-6 lg:h-8 lg:w-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-xs lg:text-sm">RA</span>
                        </div>
                        <div className="hidden sm:block">
                            <h1 className="text-lg lg:text-xl font-bold text-slate-800">ResumeAI Dashboard</h1>
                            <p className="text-xs lg:text-sm text-slate-600">AI-Powered Resume Optimization</p>
                        </div>
                        <div className="sm:hidden">
                            <h1 className="text-lg font-bold text-slate-800">ResumeAI</h1>
                        </div>
                    </div>
                </div>

                {/* Right Section - Actions */}
                <div className="flex items-center space-x-2 lg:space-x-4">
                    {/* Promotional Banner - Hidden on mobile */}
                    <div className="hidden lg:flex items-center space-x-2 bg-gradient-to-r from-green-50 to-blue-50 px-4 py-2 rounded-lg border border-green-200">
                        <span className="text-green-600 text-sm font-medium">⚡</span>
                        <span className="text-sm text-slate-700">Land a Job in 120 Days - Guaranteed</span>
                        <span className="text-xs text-slate-500">90% success rate</span>
                    </div>

                    {/* Notification Bell */}
                    <Button variant="ghost" size="icon" className="relative">
                        <Bell className="h-4 w-4 lg:h-5 lg:w-5 text-slate-600" />
                        <span className="absolute -top-1 -right-1 h-2 w-2 lg:h-3 lg:w-3 bg-red-500 rounded-full"></span>
                    </Button>

                    {/* User Section */}
                    <div className="flex items-center space-x-1 lg:space-x-2">
                        <div className="h-6 w-6 lg:h-8 lg:w-8 bg-slate-100 rounded-full flex items-center justify-center">
                            <User className="h-3 w-3 lg:h-4 lg:w-4 text-slate-600" />
                        </div>
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={handleLogout}
                            className="text-slate-600 hover:text-red-600 text-xs lg:text-sm"
                        >
                            <LogOut className="h-3 w-3 lg:h-4 lg:w-4 mr-1" />
                            <span className="hidden sm:inline">Logout</span>
                        </Button>
                    </div>
                </div>
            </div>
        </header>
    )
}
