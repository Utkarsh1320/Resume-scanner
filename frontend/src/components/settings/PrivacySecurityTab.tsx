import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Eye } from "lucide-react"

export const PrivacySecurityTab: React.FC = () => {
    const handleTwoFactorAuth = () => {
        // TODO: Implement two-factor authentication
        console.log('Enable two-factor authentication');
    };

    const handleEmailNotifications = () => {
        // TODO: Implement email notifications configuration
        console.log('Configure email notifications');
    };

    const handleDataExport = () => {
        // TODO: Implement data export
        console.log('Export user data');
    };

    const handleDeleteAccount = () => {
        // TODO: Implement account deletion with confirmation
        console.log('Delete account');
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                    <Eye className="h-5 w-5 text-green-600" />
                    <span>Privacy & Security</span>
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 border border-slate-200 rounded-lg">
                        <div>
                            <h4 className="font-semibold text-slate-700">Two-Factor Authentication</h4>
                            <p className="text-sm text-slate-600">Add an extra layer of security to your account</p>
                        </div>
                        <Button variant="outline" onClick={handleTwoFactorAuth}>
                            Enable
                        </Button>
                    </div>

                    <div className="flex items-center justify-between p-4 border border-slate-200 rounded-lg">
                        <div>
                            <h4 className="font-semibold text-slate-700">Email Notifications</h4>
                            <p className="text-sm text-slate-600">Receive updates about your account activity</p>
                        </div>
                        <Button variant="outline" onClick={handleEmailNotifications}>
                            Configure
                        </Button>
                    </div>

                    <div className="flex items-center justify-between p-4 border border-slate-200 rounded-lg">
                        <div>
                            <h4 className="font-semibold text-slate-700">Data Export</h4>
                            <p className="text-sm text-slate-600">Download a copy of your data</p>
                        </div>
                        <Button variant="outline" onClick={handleDataExport}>
                            Export
                        </Button>
                    </div>

                    <div className="flex items-center justify-between p-4 border border-red-200 rounded-lg bg-red-50">
                        <div>
                            <h4 className="font-semibold text-red-700">Delete Account</h4>
                            <p className="text-sm text-red-600">Permanently delete your account and all data</p>
                        </div>
                        <Button variant="destructive" onClick={handleDeleteAccount}>
                            Delete
                        </Button>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
};
