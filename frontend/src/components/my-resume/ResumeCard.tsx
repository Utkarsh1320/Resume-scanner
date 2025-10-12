import React from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardAction } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Trash2, FileText, Building2, Edit } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export interface ResumeData {
    id: string
    companyName: string
    jobTitle: string
    thumbnail?: string
    status: 'applied' | 'in-progress' | 'rejected'
    createdAt: string
    updatedAt: string
}

interface ResumeCardProps {
    resume: ResumeData
    onStatusChange: (id: string, status: 'applied' | 'in-progress' | 'rejected') => void
    onDelete: (id: string) => void
}

const ResumeCard: React.FC<ResumeCardProps> = ({ resume, onStatusChange, onDelete }) => {
    const navigate = useNavigate();

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'applied':
                return 'bg-blue-100 text-blue-800 border-blue-200'
            case 'in-progress':
                return 'bg-yellow-100 text-yellow-800 border-yellow-200'
            case 'rejected':
                return 'bg-red-100 text-red-800 border-red-200'
            default:
                return 'bg-gray-100 text-gray-800 border-gray-200'
        }
    }

    const getStatusLabel = (status: string) => {
        switch (status) {
            case 'applied':
                return 'Applied'
            case 'in-progress':
                return 'In Progress'
            case 'rejected':
                return 'Rejected'
            default:
                return status
        }
    }

    return (
        <Card className="hover:shadow-lg transition-shadow duration-200">
            <CardHeader>
                <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                        {/* Resume Thumbnail */}
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                            {resume.thumbnail ? (
                                <img
                                    src={resume.thumbnail}
                                    alt="Resume thumbnail"
                                    className="w-full h-full object-cover rounded-lg"
                                />
                            ) : (
                                <FileText className="w-6 h-6 text-white" />
                            )}
                        </div>

                        <div className="flex-1">
                            <CardTitle className="text-lg font-semibold text-slate-800 mb-1">
                                {resume.jobTitle}
                            </CardTitle>
                            <div className="flex items-center text-slate-600 text-sm">
                                <Building2 className="w-4 h-4 mr-1" />
                                {resume.companyName}
                            </div>
                        </div>
                    </div>

                    <CardAction>
                        <div className="flex items-center space-x-2">
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => navigate(`/resume-editor/${resume.id}`)}
                                className="text-blue-500 hover:text-blue-700 hover:bg-blue-50"
                            >
                                <Edit className="w-4 h-4" />
                            </Button>
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => onDelete(resume.id)}
                                className="text-red-500 hover:text-red-700 hover:bg-red-50"
                            >
                                <Trash2 className="w-4 h-4" />
                            </Button>
                        </div>
                    </CardAction>
                </div>
            </CardHeader>

            <CardContent>
                {/* Status Badge */}
                <div className="mb-4">
                    <Badge className={`${getStatusColor(resume.status)} border`}>
                        {getStatusLabel(resume.status)}
                    </Badge>
                </div>

                {/* Radio Buttons for Status */}
                <div className="space-y-3">
                    <div className="text-sm font-medium text-slate-700 mb-2">Update Status:</div>

                    <div className="space-y-2">
                        <label className="flex items-center space-x-2 cursor-pointer">
                            <input
                                type="radio"
                                name={`status-${resume.id}`}
                                value="applied"
                                checked={resume.status === 'applied'}
                                onChange={() => onStatusChange(resume.id, 'applied')}
                                className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                            />
                            <span className="text-sm text-slate-700">Applied</span>
                        </label>

                        <label className="flex items-center space-x-2 cursor-pointer">
                            <input
                                type="radio"
                                name={`status-${resume.id}`}
                                value="in-progress"
                                checked={resume.status === 'in-progress'}
                                onChange={() => onStatusChange(resume.id, 'in-progress')}
                                className="w-4 h-4 text-yellow-600 border-gray-300 focus:ring-yellow-500"
                            />
                            <span className="text-sm text-slate-700">In Progress</span>
                        </label>

                        <label className="flex items-center space-x-2 cursor-pointer">
                            <input
                                type="radio"
                                name={`status-${resume.id}`}
                                value="rejected"
                                checked={resume.status === 'rejected'}
                                onChange={() => onStatusChange(resume.id, 'rejected')}
                                className="w-4 h-4 text-red-600 border-gray-300 focus:ring-red-500"
                            />
                            <span className="text-sm text-slate-700">Rejected</span>
                        </label>
                    </div>
                </div>

                {/* Footer with dates */}
                <div className="mt-4 pt-3 border-t border-slate-100">
                    <div className="flex justify-between text-xs text-slate-500">
                        <span>Created: {new Date(resume.createdAt).toLocaleDateString()}</span>
                        <span>Updated: {new Date(resume.updatedAt).toLocaleDateString()}</span>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}

export default ResumeCard
