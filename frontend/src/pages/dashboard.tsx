import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '../components/ui/alert-dialog';
import {
    FileText,
    Upload,
    BarChart3,
    Plus,
    Calendar,
    TrendingUp,
    Target,
    Eye,
    Trash2,
    Link
} from 'lucide-react';
import { useState } from 'react';

type Resume = {
    id: string;
    original_filename: string;
    file_type: string;
    tailored_versions?: { id: string; title?: string }[];
    created_at?: string;
};

const Dashboard = () => {
    const [deleteConfirmOpen, setDeleteConfirmOpen] = useState<boolean>(false);
    const [resumeToDelete, setResumeToDelete] = useState<Resume | null>(null);
    const [deleteLoading, setDeleteLoading] = useState<boolean>(false);
    // Dummy resumes for now (use created_at to show a date)
    const [resumes, setResumes] = useState<Resume[]>([
        {
            id: '1',
            original_filename: 'John_Doe_Resume.pdf',
            file_type: 'pdf',
            tailored_versions: [],
            created_at: new Date().toISOString(),
        },
    ]);

    const handleDeleteResume = async (id: string) => {
        setDeleteLoading(true);
        try {
            // Simulate async delete for now; replace with API call
            await new Promise((resolve) => setTimeout(resolve, 400));
            setResumes((prev) => prev.filter((r) => r.id !== id));
            setResumeToDelete(null);
            setDeleteConfirmOpen(false);
        } finally {
            setDeleteLoading(false);
        }
    };

    // const openDeleteConfirm = () => {
    //     setDeleteConfirmOpen(true);
    // };

    const formatDate = (dateStr?: string) => {
        try {
            const d = dateStr ? new Date(dateStr) : new Date();
            return d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
        } catch {
            return '';
        }
    };

    const getFileTypeColor = (fileType: string) => {
        switch (fileType) {
            case 'pdf':
                return 'bg-red-100 text-red-800';
            case 'docx':
                return 'bg-blue-100 text-blue-800';
            case 'txt':
                return 'bg-gray-100 text-gray-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };
    const stats = [
        {
            title: 'Total Resumes',
            value: 1,
            icon: FileText,
            color: 'text-blue-600',
            bgColor: 'bg-blue-100'
        },
        {
            title: 'Tailored Versions',
            value: 1,
            icon: Target,
            color: 'text-green-600',
            bgColor: 'bg-green-100'
        },
        {
            title: 'Avg Match Score',
            value: 1,
            icon: TrendingUp,
            color: 'text-purple-600',
            bgColor: 'bg-purple-100'
        }
    ];
    return (
        <div className="space-y-6 animate-fadeInUp">
            {/* Header */}
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-slate-800 mb-2">Dashboard</h1>
                    <p className="text-slate-600">Manage your resumes and track optimization progress</p>
                </div>

                <Link to="/upload">
                    <Button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-md hover-lift">
                        <Plus className="h-4 w-4 mr-2" />
                        Upload Resume
                    </Button>
                </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {stats.map((stat, index) => (
                    <Card key={index} className="card-shadow hover-lift transition-all duration-300">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-slate-600">{stat.title}</p>
                                    <p className="text-3xl font-bold text-slate-800 mt-2">{stat.value}</p>
                                </div>
                                <div className={`${stat.bgColor} rounded-lg p-3`}>
                                    <stat.icon className={`h-6 w-6 ${stat.color}`} />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Link to="/upload">
                    <Card className="card-shadow hover-lift transition-all duration-300 cursor-pointer">
                        <CardContent className="p-6 text-center">
                            <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
                                <Upload className="h-6 w-6 text-blue-600" />
                            </div>
                            <h3 className="font-semibold text-slate-800 mb-2">Upload New Resume</h3>
                            <p className="text-sm text-slate-600">Upload and analyze a new resume with AI</p>
                        </CardContent>
                    </Card>
                </Link>

                <Link to="/matcher">
                    <Card className="card-shadow hover-lift transition-all duration-300 cursor-pointer">
                        <CardContent className="p-6 text-center">
                            <div className="bg-green-100 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
                                <BarChart3 className="h-6 w-6 text-green-600" />
                            </div>
                            <h3 className="font-semibold text-slate-800 mb-2">Job Matcher</h3>
                            <p className="text-sm text-slate-600">Compare resumes with job descriptions</p>
                        </CardContent>
                    </Card>
                </Link>

                <Card className="card-shadow hover-lift transition-all duration-300 cursor-pointer opacity-75">
                    <CardContent className="p-6 text-center">
                        <div className="bg-purple-100 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
                            <Target className="h-6 w-6 text-purple-600" />
                        </div>
                        <h3 className="font-semibold text-slate-800 mb-2">Analytics</h3>
                        <p className="text-sm text-slate-600">View detailed performance insights</p>
                        <Badge variant="secondary" className="mt-2">Coming Soon</Badge>
                    </CardContent>
                </Card>
            </div>

            {/* Recent Resumes */}
            <Card className="card-shadow">
                <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                        <FileText className="h-5 w-5" />
                        <span>Your Resumes</span>
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    {resumes.length === 0 ? (
                        <div className="text-center py-12">
                            <div className="bg-slate-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                                <FileText className="h-8 w-8 text-slate-400" />
                            </div>
                            <h3 className="text-lg font-semibold text-slate-800 mb-2">No resumes yet</h3>
                            <p className="text-slate-600 mb-6">Upload your first resume to get started with AI-powered optimization</p>
                            <Link to="/upload">
                                <Button className="bg-blue-600 hover:bg-blue-700">
                                    <Upload className="h-4 w-4 mr-2" />
                                    Upload Your First Resume
                                </Button>
                            </Link>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {resumes.map((resume) => (
                                <div
                                    key={resume.id}
                                    className="flex items-center justify-between p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors resume-section"
                                >
                                    <div className="flex items-center space-x-4">
                                        <div className="bg-blue-100 rounded-lg p-2">
                                            <FileText className="h-5 w-5 text-blue-600" />
                                        </div>

                                        <div>
                                            <h4 className="font-semibold text-slate-800">{resume.original_filename}</h4>
                                            <div className="flex items-center space-x-3 mt-1">
                                                <Badge className={getFileTypeColor(resume.file_type)}>
                                                    {resume.file_type.toUpperCase()}
                                                </Badge>
                                                <span className="text-sm text-slate-500 flex items-center">
                                                    <Calendar className="h-3 w-3 mr-1" />
                                                    {formatDate(resume.created_at)}
                                                </span>
                                                {resume.tailored_versions && resume.tailored_versions.length > 0 && (
                                                    <span className="text-sm text-green-600 font-medium">
                                                        {resume.tailored_versions.length} tailored version{resume.tailored_versions.length > 1 ? 's' : ''}
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-center space-x-2">
                                        <Link to={`/resume/${resume.id}`}>
                                            <Button variant="outline" size="sm" className="hover-lift">
                                                <Eye className="h-4 w-4 mr-1" />
                                                View
                                            </Button>
                                        </Link>
                                        <Link to={`/matcher?resume=${resume.id}`}>
                                            <Button size="sm">
                                                <BarChart3 className="h-4 w-4 mr-1" />
                                                Analyze
                                            </Button>
                                        </Link>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            // onClick={() => openDeleteConfirm(resume)}
                                            // disabled={deleteLoading}
                                            className="text-red-600 hover:text-red-700 hover:bg-red-50 border-red-200"
                                        >
                                            <Trash2 className="h-4 w-4 mr-1" />
                                            Delete
                                        </Button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </CardContent>
            </Card>

            {/* Delete Confirmation Dialog */}
            <AlertDialog open={deleteConfirmOpen} onOpenChange={setDeleteConfirmOpen}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Delete Resume</AlertDialogTitle>
                        <AlertDialogDescription>
                            Are you sure you want to delete "{resumeToDelete?.original_filename}"?
                            This action cannot be undone and will also delete all tailored versions.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel onClick={() => setResumeToDelete(null)}>
                            Cancel
                        </AlertDialogCancel>
                        <AlertDialogAction
                            onClick={() => resumeToDelete && handleDeleteResume(resumeToDelete.id)}
                            className="bg-red-600 hover:bg-red-700"
                            disabled={deleteLoading}
                        >
                            {deleteLoading ? (
                                <div className="flex items-center space-x-2">
                                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                                    <span>Deleting...</span>
                                </div>
                            ) : (
                                'Delete Resume'
                            )}
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    )
}

export default Dashboard
