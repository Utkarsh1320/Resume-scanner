import { FileText, BarChart3, Target } from "lucide-react"

const DashboardOverview = () => {
    return (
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
                            <FileText className="text-blue-600 text-lg lg:text-xl" />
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
                            <BarChart3 className="text-green-600 text-lg lg:text-xl" />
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
                            <Target className="text-purple-600 text-lg lg:text-xl" />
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
                            <BarChart3 className="text-slate-400 text-xl lg:text-2xl" />
                        </div>
                        <h3 className="text-base lg:text-lg font-medium text-slate-600 mb-2">No activity yet</h3>
                        <p className="text-slate-500 text-sm lg:text-base">Upload your first resume to get started with AI-powered optimization</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default DashboardOverview
