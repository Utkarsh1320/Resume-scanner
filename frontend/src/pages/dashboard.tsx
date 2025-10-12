import { DashboardHeader } from "@/components/dashboard/Dashboardheader"
import { Sidebar } from "@/components/dashboard/Sidebar"
import { ResumeDetailsUploadModal } from "@/components/dashboard/ResumeDetailsUploadModal"
import { useState } from "react"
import { Outlet } from "react-router-dom"

/**
 * Dashboard Layout Component
 * 
 * This component provides a fixed layout with:
 * - Fixed header at the top
 * - Fixed sidebar on the left (desktop) / overlay (mobile)
 * - Scrollable main content area
 * 
 * Layout Structure:
 * - h-screen: Full viewport height
 * - flex flex-col: Vertical flex layout
 * - overflow-hidden: Prevents page-level scrolling
 * - Main content area: overflow-y-auto for scrolling
 */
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
        <div className="h-screen bg-white flex flex-col overflow-hidden">
            {/* Fixed Header */}
            <DashboardHeader onMenuClick={() => setSidebarOpen(!sidebarOpen)} />

            {/* Main Layout Container */}
            <div className="flex flex-1 relative overflow-hidden">
                {/* Mobile Sidebar Overlay */}
                {sidebarOpen && (
                    <div
                        className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
                        onClick={() => setSidebarOpen(false)}
                    />
                )}

                {/* Fixed Sidebar */}
                <div className={`
                    ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
                    fixed inset-y-0 left-0 z-50 w-72 bg-white border-r border-slate-200 shadow-lg
                    lg:translate-x-0 lg:static lg:inset-0 lg:h-full
                    transition-transform duration-300 ease-in-out
                    flex flex-col
                `}>
                    <Sidebar
                        onClose={() => setSidebarOpen(false)}
                        onCreateResume={handleCreateResume}
                    />
                </div>

                {/* Scrollable Main Content */}
                <main className="flex-1 overflow-y-auto overflow-x-hidden bg-gradient-to-br from-slate-50 to-blue-50">
                    <div className="p-4 lg:p-6 min-h-full">
                        <Outlet />
                    </div>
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
