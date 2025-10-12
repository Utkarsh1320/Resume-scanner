/**
 * Example component showing how to integrate with the Settings page
 * This demonstrates how other components can interact with user settings
 */

import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { User, Settings } from 'lucide-react';
import { Link } from 'react-router-dom';

export const UserProfileCard: React.FC = () => {
    // This would typically come from Redux state or API
    const userInfo = {
        name: 'John Doe',
        email: 'john.doe@example.com',
        phone: '+1 (555) 123-4567',
        location: 'San Francisco, CA'
    };

    return (
        <Card className="w-full max-w-md">
            <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                    <User className="h-5 w-5 text-blue-600" />
                    <span>Profile Overview</span>
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <div className="flex justify-between">
                        <span className="text-sm text-slate-600">Name:</span>
                        <span className="text-sm font-medium">{userInfo.name}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-sm text-slate-600">Email:</span>
                        <span className="text-sm font-medium">{userInfo.email}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-sm text-slate-600">Phone:</span>
                        <span className="text-sm font-medium">{userInfo.phone}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-sm text-slate-600">Location:</span>
                        <span className="text-sm font-medium">{userInfo.location}</span>
                    </div>
                </div>

                <div className="pt-4 border-t border-slate-200">
                    <Link to="/dashboard/settings">
                        <Button className="w-full" variant="outline">
                            <Settings className="mr-2 h-4 w-4" />
                            Manage Settings
                        </Button>
                    </Link>
                </div>
            </CardContent>
        </Card>
    );
};
