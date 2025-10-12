import { useState } from "react"
import {
    MessageDisplay,
    SettingsTabs,
    PersonalInformationTab,
    ChangePasswordTab,
    PrivacySecurityTab
} from "@/components/settings"
import type { UserSettings, PasswordChange } from "@/types/settingsTypes"

const Settings = () => {
    const [activeTab, setActiveTab] = useState<'personal' | 'password' | 'privacy'>('personal');
    const [isLoading, setIsLoading] = useState(false);
    const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

    // Form states
    const [personalInfo, setPersonalInfo] = useState<UserSettings>({
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        phone: '+1 (555) 123-4567',
        address: '123 Main Street',
        city: 'San Francisco',
        state: 'CA',
        zipCode: '94105',
        country: 'United States',
        dateOfBirth: '1990-01-15',
        bio: 'Experienced software developer with a passion for creating innovative solutions.'
    });

    const [passwordData, setPasswordData] = useState<PasswordChange>({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    });

    const handlePersonalInfoChange = (field: keyof UserSettings, value: string) => {
        setPersonalInfo(prev => ({ ...prev, [field]: value }));
    };

    const handlePasswordChange = (field: keyof PasswordChange, value: string) => {
        setPasswordData(prev => ({ ...prev, [field]: value }));
    };

    const handleSavePersonalInfo = async () => {
        setIsLoading(true);
        setMessage(null);

        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000));

            setMessage({ type: 'success', text: 'Personal information updated successfully!' });
        } catch {
            setMessage({ type: 'error', text: 'Failed to update personal information. Please try again.' });
        } finally {
            setIsLoading(false);
        }
    };

    const handleChangePassword = async () => {
        setIsLoading(true);
        setMessage(null);

        // Validation
        if (passwordData.newPassword !== passwordData.confirmPassword) {
            setMessage({ type: 'error', text: 'New passwords do not match.' });
            setIsLoading(false);
            return;
        }

        if (passwordData.newPassword.length < 8) {
            setMessage({ type: 'error', text: 'Password must be at least 8 characters long.' });
            setIsLoading(false);
            return;
        }

        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000));

            setMessage({ type: 'success', text: 'Password changed successfully!' });
            setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
        } catch {
            setMessage({ type: 'error', text: 'Failed to change password. Please check your current password.' });
        } finally {
            setIsLoading(false);
        }
    };

    const renderActiveTab = () => {
        switch (activeTab) {
            case 'personal':
                return (
                    <PersonalInformationTab
                        personalInfo={personalInfo}
                        onPersonalInfoChange={handlePersonalInfoChange}
                        onSave={handleSavePersonalInfo}
                        isLoading={isLoading}
                    />
                );
            case 'password':
                return (
                    <ChangePasswordTab
                        passwordData={passwordData}
                        onPasswordChange={handlePasswordChange}
                        onChangePassword={handleChangePassword}
                        isLoading={isLoading}
                    />
                );
            case 'privacy':
                return <PrivacySecurityTab />;
            default:
                return null;
        }
    };

    return (
        <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-800 mb-2">Settings</h1>
                <p className="text-slate-600">Manage your account settings and preferences</p>
            </div>

            {/* Message Display */}
            <MessageDisplay message={message} />

            {/* Tab Navigation */}
            <SettingsTabs activeTab={activeTab} onTabChange={setActiveTab} />

            {/* Tab Content */}
            <div className="space-y-6">
                {renderActiveTab()}
            </div>
        </div>
    )
}

export default Settings