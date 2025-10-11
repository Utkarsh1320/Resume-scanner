import { DashboardHeader } from "@/components/dashboard/Dashboardheader"
import { Sidebar } from "@/components/dashboard/Sidebar"
import { ResumeDetailsUploadModal } from "@/components/dashboard/ResumeDetailsUploadModal"
import { useState } from "react"
import { Outlet } from "react-router-dom"

const Dashboard = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleCreateResume = () => {
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
    };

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
                    <Sidebar
                        onClose={() => setSidebarOpen(false)}
                        onCreateResume={handleCreateResume}
                    />
                </div>

                {/* Main Content */}
                <main className="flex-1 p-4 lg:p-6 min-h-screen">
                    <Outlet />
                </main>
            </div>

            {/* Resume Details Upload Modal - Global */}
            <ResumeDetailsUploadModal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
            />
        </div>
    )
}

export default Dashboard
