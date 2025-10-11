import { Button } from "@/components/ui/button"
import { Link } from 'react-router-dom'
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, BarChart3, Brain, CheckCircle, FileText, Target, Upload, Zap } from "lucide-react"
import { useSelector, useDispatch } from 'react-redux'
import type { RootState, AppDispatch } from '@/store/store'
import { logoutUser } from '@/store/slice/authSlice'

const Landing = () => {
    const isAuthenticated = useSelector((state: RootState) => state.auth.isAuthenticated);
    const dispatch = useDispatch<AppDispatch>();

    const handleLogout = async () => {
        try {
            await dispatch(logoutUser()).unwrap();
        } catch (error) {
            console.error('Logout failed:', error);
        }
    };

    const features = [
        {
            icon: Upload,
            title: 'Smart Resume Upload',
            description: 'Upload PDF, DOCX, or TXT files and get instant AI-powered parsing of your resume sections.'
        },
        {
            icon: Brain,
            title: 'AI Keyword Extraction',
            description: 'Advanced NLP technology extracts and categorizes keywords, skills, and entities from your resume.'
        },
        {
            icon: Target,
            title: 'Job Matching Analysis',
            description: 'Compare your resume against job descriptions to see match scores and missing keywords.'
        },
        {
            icon: Zap,
            title: 'Resume Tailoring',
            description: 'Get AI-powered suggestions to tailor your resume for specific job opportunities.'
        }
    ];

    const benefits = [
        'Increase interview callbacks by up to 3x',
        'Save hours of manual resume optimization',
        'Get data-driven insights on your skills',
        'Track tailored versions for different roles'
    ];
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
            <header className="bg-white/80 backdrop-blur-sm border-b border-slate-200">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                            <FileText className="h-8 w-8 text-blue-600" />
                            <span className="text-xl font-bold text-gradient">ResumeAI</span>
                        </div>

                        <div className="flex items-center space-x-4">
                            {!isAuthenticated ? (
                                <Link to="/login">
                                    <Button variant="ghost" className="font-medium">
                                        Sign In
                                    </Button>
                                </Link>
                            ) : (
                                <Button
                                    variant="ghost"
                                    className="font-medium"
                                    onClick={handleLogout}
                                >
                                    Logout
                                </Button>
                            )}
                            <Link to="/signup">
                                <Button className="bg-blue-600 hover:bg-blue-700 text-white font-medium">
                                    Get Started
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </header>
            <section className="py-20 px-4">
                <div className="container mx-auto text-center">
                    <div className="animate-fadeInUp">
                        <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gradient">
                            Transform Your Resume with AI
                        </h1>
                        <p className="text-xl text-slate-600 mb-8 max-w-3xl mx-auto leading-relaxed">
                            Use cutting-edge NLP technology to analyze, optimize, and tailor your resume
                            for maximum impact. Get more interviews with AI-powered insights.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                            <Link to="/signup">
                                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-4 rounded-xl shadow-lg hover-lift">
                                    Start Free Analysis
                                    <ArrowRight className="ml-2 h-5 w-5" />
                                </Button>
                            </Link>
                            <Button variant="outline" size="lg" className="font-semibold px-8 py-4 rounded-xl border-2 hover-lift">
                                Watch Demo
                            </Button>
                        </div>
                    </div>

                    {/* Hero Visual */}
                    <div className="animate-slideInRight">
                        <Card className="max-w-4xl mx-auto glass shadow-2xl">
                            <CardContent className="p-8">
                                <div className="grid md:grid-cols-3 gap-6">
                                    <div className="text-center">
                                        <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                                            <Upload className="h-8 w-8 text-blue-600" />
                                        </div>
                                        <h3 className="font-semibold mb-2">Upload Resume</h3>
                                        <p className="text-sm text-slate-600">PDF, DOCX, or TXT format</p>
                                    </div>
                                    <div className="text-center">
                                        <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                                            <Brain className="h-8 w-8 text-green-600" />
                                        </div>
                                        <h3 className="font-semibold mb-2">AI Analysis</h3>
                                        <p className="text-sm text-slate-600">Extract keywords & skills</p>
                                    </div>
                                    <div className="text-center">
                                        <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                                            <Target className="h-8 w-8 text-purple-600" />
                                        </div>
                                        <h3 className="font-semibold mb-2">Get Results</h3>
                                        <p className="text-sm text-slate-600">Tailored recommendations</p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>
            <section className="py-20 px-4 bg-white/50">
                <div className="container mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold mb-4 text-slate-800">
                            Powerful Features for Modern Job Seekers
                        </h2>
                        <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                            Everything you need to create winning resumes that get noticed by recruiters and ATS systems.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {features.map((feature, index) => (
                            <Card key={index} className="card-shadow hover-lift transition-all duration-300">
                                <CardContent className="p-6 text-center">
                                    <div className="bg-blue-50 rounded-xl w-16 h-16 flex items-center justify-center mx-auto mb-4">
                                        <feature.icon className="h-8 w-8 text-blue-600" />
                                    </div>
                                    <h3 className="text-xl font-semibold mb-3 text-slate-800">
                                        {feature.title}
                                    </h3>
                                    <p className="text-slate-600 leading-relaxed">
                                        {feature.description}
                                    </p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>
            <section className="py-20 px-4">
                <div className="container mx-auto">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-4xl font-bold mb-6 text-slate-800">
                                Why Choose ResumeAI?
                            </h2>
                            <p className="text-xl text-slate-600 mb-8 leading-relaxed">
                                Our AI-powered platform gives you the competitive edge you need
                                in today's job market. Transform your resume from ordinary to extraordinary.
                            </p>

                            <div className="space-y-4">
                                {benefits.map((benefit, index) => (
                                    <div key={index} className="flex items-center space-x-3">
                                        <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0" />
                                        <span className="text-lg text-slate-700">{benefit}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-8">

                                <Link to="/signup">
                                    <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold px-8 py-4 rounded-xl shadow-lg hover-lift">
                                        Start Your Free Analysis
                                        <ArrowRight className="ml-2 h-5 w-5" />
                                    </Button>
                                </Link>
                            </div>
                        </div>

                        <div className="relative">
                            <Card className="card-shadow-lg">
                                <CardContent className="p-8">
                                    <div className="space-y-6">
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm font-medium text-slate-600">Match Score</span>
                                            <span className="text-2xl font-bold text-green-600">87%</span>
                                        </div>

                                        <div className="match-score-bar">
                                            <div className="match-score-fill match-score-high" style={{ width: '87%' }}></div>
                                        </div>

                                        <div className="space-y-3">
                                            <div className="flex flex-wrap gap-2">
                                                <span className="keyword-highlight">React</span>
                                                <span className="keyword-highlight">JavaScript</span>
                                                <span className="keyword-highlight">Node.js</span>
                                                <span className="keyword-missing">Python</span>
                                            </div>

                                            <div className="text-sm text-slate-600">
                                                <strong>Missing Keywords:</strong> Python, Docker, AWS
                                            </div>

                                            <div className="text-sm text-green-600">
                                                <strong>Strong Matches:</strong> React, JavaScript, Node.js
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Floating elements */}
                            <div className="absolute -top-4 -right-4 bg-blue-500 text-white rounded-full w-12 h-12 flex items-center justify-center shadow-lg">
                                <BarChart3 className="h-6 w-6" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="py-20 px-4 gradient-hero">
                <div className="container mx-auto text-center">
                    <h2 className="text-4xl font-bold text-white mb-6">
                        Ready to Land Your Dream Job?
                    </h2>
                    <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
                        Join thousands of professionals who have improved their resume
                        match rates and landed better opportunities with ResumeAI.
                    </p>

                    <Link to="/signup">
                        <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 font-semibold px-8 py-4 rounded-xl shadow-lg hover-lift">
                            Get Started for Free
                            <ArrowRight className="ml-2 h-5 w-5" />
                        </Button>
                    </Link>
                </div>
            </section>
            <footer className="bg-slate-800 text-white py-12 px-4">
                <div className="container mx-auto text-center">
                    <div className="flex items-center justify-center space-x-2 mb-4">
                        <FileText className="h-6 w-6" />
                        <span className="text-lg font-bold">ResumeAI</span>
                    </div>
                    <p className="text-slate-400">
                        Empowering careers with AI-powered resume optimization.
                    </p>
                </div>
            </footer>
        </div>
    )
}

export default Landing
