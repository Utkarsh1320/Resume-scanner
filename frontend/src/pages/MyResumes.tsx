import { useState } from "react"
import { Button } from "@/components/ui/button"
import { FileText, Search, Filter } from "lucide-react"
import { Input } from "@/components/ui/input"

const MyResumes = () => {
    const [searchTerm, setSearchTerm] = useState('');

    return (
        <div className="max-w-7xl mx-auto">
            {/* Search and Filter Bar */}
            <div className="mb-8">
                <div className="flex items-center space-x-4">
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <Input
                            placeholder="Search resumes..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-10 border-slate-300 focus:border-blue-500 focus:ring-blue-500"
                        />
                    </div>
                    <Button variant="outline" className="flex items-center">
                        <Filter className="mr-2 h-4 w-4" />
                        Filter
                    </Button>
                </div>
            </div>

            {/* Empty State */}
            <div className="text-center py-16">
                <div className="h-24 w-24 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <FileText className="h-12 w-12 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-slate-700 mb-3">No resumes yet</h3>
                <p className="text-slate-500 mb-6 max-w-md mx-auto">
                    Get started by creating your first resume or uploading an existing one to begin optimizing with AI.
                </p>

            </div>

            {/* Resume Grid Placeholder */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
                {/* This will be populated with actual resume cards */}
            </div>
        </div>
    )
}

export default MyResumes
