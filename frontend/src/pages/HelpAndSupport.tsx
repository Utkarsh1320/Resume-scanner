import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
    Send,
    CheckCircle,
    AlertCircle,
    MessageSquare,
    Mail,
    Phone,
    Clock,
} from "lucide-react"
import type { HelpRequest } from "@/types/helpTypes"

const HelpAndSupport = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

    const [helpRequest, setHelpRequest] = useState<HelpRequest>({
        title: '',
        description: '',
        category: '',
        priority: 'medium',
        email: ''
    });

    const handleInputChange = (field: keyof HelpRequest, value: string) => {
        setHelpRequest(prev => ({ ...prev, [field]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setMessage(null);

        // Validation
        if (!helpRequest.title.trim()) {
            setMessage({ type: 'error', text: 'Please enter a title for your request.' });
            setIsSubmitting(false);
            return;
        }

        if (!helpRequest.description.trim()) {
            setMessage({ type: 'error', text: 'Please provide a description of your issue.' });
            setIsSubmitting(false);
            return;
        }

        if (!helpRequest.category) {
            setMessage({ type: 'error', text: 'Please select a category for your request.' });
            setIsSubmitting(false);
            return;
        }

        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1500));

            setMessage({
                type: 'success',
                text: 'Your help request has been submitted successfully! We\'ll get back to you within 24 hours.'
            });

            // Reset form
            setHelpRequest({
                title: '',
                description: '',
                category: '',
                priority: 'medium',
                email: ''
            });
        } catch {
            setMessage({
                type: 'error',
                text: 'Failed to submit your request. Please try again or contact us directly.'
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    // const quickHelpItems = [
    //     {
    //         icon: FileText,
    //         title: "Getting Started",
    //         description: "Learn how to create and optimize your first resume",
    //         action: "View Guide"
    //     },
    //     {
    //         icon: Bug,
    //         title: "Report a Bug",
    //         description: "Found an issue? Let us know so we can fix it",
    //         action: "Report Bug"
    //     },
    //     {
    //         icon: CircleQuestionMark,
    //         title: "FAQ",
    //         description: "Find answers to commonly asked questions",
    //         action: "Browse FAQ"
    //     }
    // ];

    return (
        <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-800 mb-2">Help & Support</h1>
                <p className="text-slate-600">Get assistance with your ResumeAI experience</p>
            </div>

            {/* Message Display */}
            {message && (
                <div className={`mb-6 p-4 rounded-lg flex items-center space-x-2 ${message.type === 'success'
                    ? 'bg-green-50 border border-green-200 text-green-800'
                    : 'bg-red-50 border border-red-200 text-red-800'
                    }`}>
                    {message.type === 'success' ? (
                        <CheckCircle className="h-5 w-5" />
                    ) : (
                        <AlertCircle className="h-5 w-5" />
                    )}
                    <span>{message.text}</span>
                </div>
            )}

            {/* Quick Help Section */}
            {/* <div className="mb-8">
                <h2 className="text-xl font-semibold text-slate-800 mb-4">Quick Help</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {quickHelpItems.map((item, index) => {
                        const Icon = item.icon;
                        return (
                            <Card key={index} className="hover:shadow-md transition-shadow cursor-pointer">
                                <CardContent className="p-4">
                                    <div className="flex items-start space-x-3">
                                        <div className="h-10 w-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                            <Icon className="h-5 w-5 text-blue-600" />
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="font-semibold text-slate-800 mb-1">{item.title}</h3>
                                            <p className="text-sm text-slate-600 mb-3">{item.description}</p>
                                            <Button variant="outline" size="sm" className="text-xs">
                                                {item.action}
                                            </Button>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>
            </div> */}

            {/* Contact Information */}
            <div className="mb-8">
                <h2 className="text-xl font-semibold text-slate-800 mb-4">Contact Information</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Card>
                        <CardContent className="p-4">
                            <div className="flex items-center space-x-3">
                                <div className="h-10 w-10 bg-green-100 rounded-lg flex items-center justify-center">
                                    <Mail className="h-5 w-5 text-green-600" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-slate-800">Email Support</h3>
                                    <p className="text-sm text-slate-600">support@resumeai.com</p>
                                    <p className="text-xs text-slate-500">Response within 24 hours</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="p-4">
                            <div className="flex items-center space-x-3">
                                <div className="h-10 w-10 bg-blue-100 rounded-lg flex items-center justify-center">
                                    <Phone className="h-5 w-5 text-blue-600" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-slate-800">Phone Support</h3>
                                    <p className="text-sm text-slate-600">+1 (555) 123-4567</p>
                                    <p className="text-xs text-slate-500">Mon-Fri, 9AM-6PM EST</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>

            {/* Help Request Form */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                        <MessageSquare className="h-5 w-5 text-blue-600" />
                        <span>Request Help</span>
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Title Input */}
                        <div className="space-y-2">
                            <Label htmlFor="title">Title *</Label>
                            <Input
                                id="title"
                                value={helpRequest.title}
                                onChange={(e) => handleInputChange('title', e.target.value)}
                                placeholder="Brief description of your issue or question"
                                className="border-slate-300 focus:border-blue-500 focus:ring-blue-500"
                            />
                        </div>

                        {/* Category Selection */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="category">Category *</Label>
                                <Select value={helpRequest.category} onValueChange={(value) => handleInputChange('category', value)}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select a category" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="technical">Technical Issue</SelectItem>
                                        <SelectItem value="account">Account & Billing</SelectItem>
                                        <SelectItem value="feature">Feature Request</SelectItem>
                                        <SelectItem value="bug">Bug Report</SelectItem>
                                        <SelectItem value="general">General Question</SelectItem>
                                        <SelectItem value="other">Other</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="priority">Priority</Label>
                                <Select value={helpRequest.priority} onValueChange={(value) => handleInputChange('priority', value)}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select priority" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="low">Low</SelectItem>
                                        <SelectItem value="medium">Medium</SelectItem>
                                        <SelectItem value="high">High</SelectItem>
                                        <SelectItem value="urgent">Urgent</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        {/* Email Input */}
                        <div className="space-y-2">
                            <Label htmlFor="email">Email Address</Label>
                            <Input
                                id="email"
                                type="email"
                                value={helpRequest.email}
                                onChange={(e) => handleInputChange('email', e.target.value)}
                                placeholder="your.email@example.com (optional)"
                                className="border-slate-300 focus:border-blue-500 focus:ring-blue-500"
                            />
                            <p className="text-xs text-slate-500">
                                We'll use this to follow up on your request. If not provided, we'll use your account email.
                            </p>
                        </div>

                        {/* Description Textarea */}
                        <div className="space-y-2">
                            <Label htmlFor="description">Description *</Label>
                            <Textarea
                                id="description"
                                value={helpRequest.description}
                                onChange={(e) => handleInputChange('description', e.target.value)}
                                placeholder="Please provide detailed information about your issue or question. Include any error messages, steps to reproduce, or specific details that might help us assist you better."
                                className="min-h-[150px] resize-none border-slate-300 focus:border-blue-500 focus:ring-blue-500"
                            />
                            <p className="text-xs text-slate-500">
                                The more details you provide, the better we can help you.
                            </p>
                        </div>

                        {/* Submit Button */}
                        <div className="flex justify-end pt-4 border-t border-slate-200">
                            <Button
                                type="submit"
                                disabled={isSubmitting}
                                className="bg-blue-600 hover:bg-blue-700 text-white"
                            >
                                <Send className="mr-2 h-4 w-4" />
                                {isSubmitting ? 'Submitting...' : 'Submit Request'}
                            </Button>
                        </div>
                    </form>
                </CardContent>
            </Card>

            {/* Response Time Information */}
            <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-center space-x-2">
                    <Clock className="h-5 w-5 text-blue-600" />
                    <div>
                        <h4 className="font-semibold text-blue-800">Response Time</h4>
                        <p className="text-sm text-blue-700">
                            We typically respond to help requests within 24 hours. For urgent issues,
                            please call our phone support line.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default HelpAndSupport
