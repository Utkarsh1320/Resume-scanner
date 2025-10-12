import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { User, Mail, Phone, MapPin, Calendar, Save } from "lucide-react"
import type { UserSettings } from "@/types/settingsTypes"

interface PersonalInformationTabProps {
    personalInfo: UserSettings;
    onPersonalInfoChange: (field: keyof UserSettings, value: string) => void;
    onSave: () => void;
    isLoading: boolean;
}

export const PersonalInformationTab: React.FC<PersonalInformationTabProps> = ({
    personalInfo,
    onPersonalInfoChange,
    onSave,
    isLoading
}) => {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                    <User className="h-5 w-5 text-blue-600" />
                    <span>Personal Information</span>
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                {/* Basic Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="firstName">First Name</Label>
                        <Input
                            id="firstName"
                            value={personalInfo.firstName}
                            onChange={(e) => onPersonalInfoChange('firstName', e.target.value)}
                            placeholder="Enter your first name"
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input
                            id="lastName"
                            value={personalInfo.lastName}
                            onChange={(e) => onPersonalInfoChange('lastName', e.target.value)}
                            placeholder="Enter your last name"
                        />
                    </div>
                </div>

                {/* Contact Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="email">Email Address</Label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                            <Input
                                id="email"
                                type="email"
                                value={personalInfo.email}
                                onChange={(e) => onPersonalInfoChange('email', e.target.value)}
                                className="pl-10"
                                placeholder="Enter your email"
                            />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <div className="relative">
                            <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                            <Input
                                id="phone"
                                type="tel"
                                value={personalInfo.phone}
                                onChange={(e) => onPersonalInfoChange('phone', e.target.value)}
                                className="pl-10"
                                placeholder="Enter your phone number"
                            />
                        </div>
                    </div>
                </div>

                {/* Address Information */}
                <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-slate-700 flex items-center space-x-2">
                        <MapPin className="h-5 w-5 text-green-600" />
                        <span>Address Information</span>
                    </h3>

                    <div className="space-y-2">
                        <Label htmlFor="address">Street Address</Label>
                        <Input
                            id="address"
                            value={personalInfo.address}
                            onChange={(e) => onPersonalInfoChange('address', e.target.value)}
                            placeholder="Enter your street address"
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="city">City</Label>
                            <Input
                                id="city"
                                value={personalInfo.city}
                                onChange={(e) => onPersonalInfoChange('city', e.target.value)}
                                placeholder="Enter city"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="state">State/Province</Label>
                            <Input
                                id="state"
                                value={personalInfo.state}
                                onChange={(e) => onPersonalInfoChange('state', e.target.value)}
                                placeholder="Enter state"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="zipCode">ZIP/Postal Code</Label>
                            <Input
                                id="zipCode"
                                value={personalInfo.zipCode}
                                onChange={(e) => onPersonalInfoChange('zipCode', e.target.value)}
                                placeholder="Enter ZIP code"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="country">Country</Label>
                        <Select value={personalInfo.country} onValueChange={(value) => onPersonalInfoChange('country', value)}>
                            <SelectTrigger>
                                <SelectValue placeholder="Select your country" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="United States">United States</SelectItem>
                                <SelectItem value="Canada">Canada</SelectItem>
                                <SelectItem value="United Kingdom">United Kingdom</SelectItem>
                                <SelectItem value="Australia">Australia</SelectItem>
                                <SelectItem value="Germany">Germany</SelectItem>
                                <SelectItem value="France">France</SelectItem>
                                <SelectItem value="India">India</SelectItem>
                                <SelectItem value="Other">Other</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                {/* Additional Information */}
                <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-slate-700 flex items-center space-x-2">
                        <Calendar className="h-5 w-5 text-purple-600" />
                        <span>Additional Information</span>
                    </h3>

                    <div className="space-y-2">
                        <Label htmlFor="dateOfBirth">Date of Birth</Label>
                        <Input
                            id="dateOfBirth"
                            type="date"
                            value={personalInfo.dateOfBirth}
                            onChange={(e) => onPersonalInfoChange('dateOfBirth', e.target.value)}
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="bio">Bio/About Me</Label>
                        <Textarea
                            id="bio"
                            value={personalInfo.bio}
                            onChange={(e) => onPersonalInfoChange('bio', e.target.value)}
                            placeholder="Tell us about yourself..."
                            className="min-h-[100px] resize-none"
                        />
                    </div>
                </div>

                <div className="flex justify-end pt-4 border-t border-slate-200">
                    <Button
                        onClick={onSave}
                        disabled={isLoading}
                        className="bg-blue-600 hover:bg-blue-700 text-white"
                    >
                        <Save className="mr-2 h-4 w-4" />
                        {isLoading ? 'Saving...' : 'Save Changes'}
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
};
