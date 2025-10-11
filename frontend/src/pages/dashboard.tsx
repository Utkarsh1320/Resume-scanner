import { DashboardHeader } from "@/components/dashboard/Dashboardheader"
import { Sidebar } from "@/components/dashboard/Sidebar"
import { useState } from "react"

const Dashboard = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
            <DashboardHeader onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
            <div className="flex relative">
                {/* Mobile Sidebar Overlay */}
                {sidebarOpen && (
                    <div
                        className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
                        onClick={() => setSidebarOpen(false)}
                    />
                )}

                {/* Sidebar */}
                <div className={`
                    ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
                    fixed inset-y-0 left-0 z-50 w-72 bg-white border-r border-slate-200 shadow-lg
                    lg:translate-x-0 lg:static lg:inset-0
                    transition-transform duration-300 ease-in-out
                `}>
                    <Sidebar onClose={() => setSidebarOpen(false)} />
                </div>

                {/* Main Content */}
                <main className="flex-1 p-4 lg:p-6 min-h-screen">
                    <div className="max-w-7xl mx-auto">
                        <div className="mb-6 lg:mb-8">
                            <h1 className="text-2xl lg:text-3xl font-bold text-slate-800 mb-2">Welcome to Your Dashboard</h1>
                            <p className="text-slate-600 text-sm lg:text-base">Manage your resumes and track your optimization progress</p>
                        </div>

                        {/* Dashboard Content Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
                            {/* Quick Stats Cards */}
                            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 lg:p-6 hover:shadow-md transition-shadow">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-xs lg:text-sm font-medium text-slate-600">Total Resumes</p>
                                        <p className="text-xl lg:text-2xl font-bold text-slate-800">0</p>
                                    </div>
                                    <div className="h-10 w-10 lg:h-12 lg:w-12 bg-blue-100 rounded-lg flex items-center justify-center">
                                        <span className="text-blue-600 text-lg lg:text-xl">📄</span>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 lg:p-6 hover:shadow-md transition-shadow">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-xs lg:text-sm font-medium text-slate-600">Optimized</p>
                                        <p className="text-xl lg:text-2xl font-bold text-green-600">0</p>
                                    </div>
                                    <div className="h-10 w-10 lg:h-12 lg:w-12 bg-green-100 rounded-lg flex items-center justify-center">
                                        <span className="text-green-600 text-lg lg:text-xl">✨</span>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 lg:p-6 hover:shadow-md transition-shadow sm:col-span-2 lg:col-span-1">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-xs lg:text-sm font-medium text-slate-600">Match Score</p>
                                        <p className="text-xl lg:text-2xl font-bold text-purple-600">0%</p>
                                    </div>
                                    <div className="h-10 w-10 lg:h-12 lg:w-12 bg-purple-100 rounded-lg flex items-center justify-center">
                                        <span className="text-purple-600 text-lg lg:text-xl">🎯</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Recent Activity */}
                        <div className="mt-6 lg:mt-8">
                            <h2 className="text-lg lg:text-xl font-semibold text-slate-800 mb-4">Recent Activity</h2>
                            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 lg:p-6">
                                <div className="text-center py-8 lg:py-12">
                                    <div className="h-12 w-12 lg:h-16 lg:w-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <span className="text-slate-400 text-xl lg:text-2xl">📊</span>
                                    </div>
                                    <h3 className="text-base lg:text-lg font-medium text-slate-600 mb-2">No activity yet</h3>
                                    <p className="text-slate-500 text-sm lg:text-base">Upload your first resume to get started with AI-powered optimization</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    )
}

export default Dashboard
