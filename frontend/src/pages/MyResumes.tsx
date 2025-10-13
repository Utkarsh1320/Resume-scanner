import { useState } from "react"
import { Button } from "@/components/ui/button"
import { FileText, Search, Filter, RefreshCw } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import ResumeCard, { type ResumeData } from "@/components/my-resume/ResumeCard"
import { useUserResumes } from "@/hooks/useUserResumes"
import { Alert, AlertDescription } from "@/components/ui/alert"

const MyResumes = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState<'all' | 'applied' | 'in-progress' | 'rejected'>('all');

    const {
        resumes,
        isLoading,
        error,
        handleDeleteResume,
        handleStatusChange,
        refreshResumes,
        clearErrorState
    } = useUserResumes();

    const clearFilters = () => {
        setSearchTerm('');
        setStatusFilter('all');
    };

    // Convert UserResume to ResumeData format
    const resumeData: ResumeData[] = resumes.map(resume => ({
        id: resume.id,
        companyName: resume.companyName,
        jobTitle: resume.jobTitle,
        thumbnail: undefined,
        status: resume.status,
        createdAt: resume.createdAt,
        updatedAt: resume.updatedAt
    }));

    const filteredResumes = resumeData.filter(resume => {
        // Search filter
        const matchesSearch = resume.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            resume.jobTitle.toLowerCase().includes(searchTerm.toLowerCase());

        // Status filter
        const matchesStatus = statusFilter === 'all' || resume.status === statusFilter;

        return matchesSearch && matchesStatus;
    });

    return (
        <div className="max-w-7xl mx-auto">
            {/* Error Alert */}
            {error && (
                <Alert className="mb-6 border-red-200 bg-red-50">
                    <AlertDescription className="text-red-800">
                        {error}
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={clearErrorState}
                            className="ml-2"
                        >
                            Dismiss
                        </Button>
                    </AlertDescription>
                </Alert>
            )}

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
                    <Select value={statusFilter} onValueChange={(value: 'all' | 'applied' | 'in-progress' | 'rejected') => setStatusFilter(value)}>
                        <SelectTrigger className="w-[180px]">
                            <Filter className="mr-2 h-4 w-4" />
                            <SelectValue placeholder="Filter by status" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Status</SelectItem>
                            <SelectItem value="applied">Applied</SelectItem>
                            <SelectItem value="in-progress">In Progress</SelectItem>
                            <SelectItem value="rejected">Rejected</SelectItem>
                        </SelectContent>
                    </Select>
                    <Button
                        variant="outline"
                        onClick={refreshResumes}
                        disabled={isLoading}
                        className="text-slate-600 hover:text-slate-800"
                    >
                        <RefreshCw className={`h-4 w-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
                        Refresh
                    </Button>
                    {(searchTerm || statusFilter !== 'all') && (
                        <Button
                            variant="outline"
                            onClick={clearFilters}
                            className="text-slate-600 hover:text-slate-800"
                        >
                            Clear Filters
                        </Button>
                    )}
                </div>
            </div>

            {/* Loading State */}
            {isLoading && resumes.length === 0 && (
                <div className="text-center py-16">
                    <div className="h-24 w-24 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <RefreshCw className="h-12 w-12 text-blue-600 animate-spin" />
                    </div>
                    <h3 className="text-xl font-semibold text-slate-700 mb-3">
                        Loading your resumes...
                    </h3>
                    <p className="text-slate-500">
                        Please wait while we fetch your resume data.
                    </p>
                </div>
            )}

            {/* Resume Grid */}
            {!isLoading && filteredResumes.length === 0 ? (
                <div className="text-center py-16">
                    <div className="h-24 w-24 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <FileText className="h-12 w-12 text-blue-600" />
                    </div>
                    <h3 className="text-xl font-semibold text-slate-700 mb-3">
                        {searchTerm || statusFilter !== 'all' ? 'No matching resumes found' : 'No resumes yet'}
                    </h3>
                    <p className="text-slate-500 mb-6 max-w-md mx-auto">
                        {searchTerm || statusFilter !== 'all'
                            ? 'Try adjusting your search terms or filter to find what you\'re looking for.'
                            : 'Get started by creating your first resume or uploading an existing one to begin optimizing with AI.'
                        }
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredResumes.map((resume) => (
                        <ResumeCard
                            key={resume.id}
                            resume={resume}
                            onStatusChange={handleStatusChange}
                            onDelete={handleDeleteResume}
                        />
                    ))}
                </div>
            )}
        </div>
    )
}

export default MyResumes
