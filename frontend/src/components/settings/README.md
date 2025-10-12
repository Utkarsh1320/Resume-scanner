# Settings Components

This folder contains modular components for the Settings page, providing better code organization, maintainability, and reusability.

## Component Structure

```
components/settings/
├── index.ts                    # Barrel export file
├── MessageDisplay.tsx          # Success/error message display
├── SettingsTabs.tsx           # Tab navigation component
├── PersonalInformationTab.tsx # Personal info form
├── ChangePasswordTab.tsx      # Password change form
└── PrivacySecurityTab.tsx     # Privacy & security options
```

## Components

### MessageDisplay
- **Purpose**: Displays success and error messages
- **Props**: `message` (type: success/error with text)
- **Features**: Conditional rendering, styled alerts

### SettingsTabs
- **Purpose**: Tab navigation for different settings sections
- **Props**: `activeTab`, `onTabChange`
- **Features**: Responsive design, active state management

### PersonalInformationTab
- **Purpose**: Form for managing personal information
- **Props**: `personalInfo`, `onPersonalInfoChange`, `onSave`, `isLoading`
- **Features**: 
  - Basic info (name, email, phone)
  - Address information
  - Additional details (DOB, bio)
  - Form validation and submission

### ChangePasswordTab
- **Purpose**: Form for changing user password
- **Props**: `passwordData`, `onPasswordChange`, `onChangePassword`, `isLoading`
- **Features**:
  - Password visibility toggles
  - Password strength requirements
  - Form validation
  - Secure password handling

### PrivacySecurityTab
- **Purpose**: Privacy and security settings
- **Props**: None (self-contained)
- **Features**:
  - Two-factor authentication
  - Email notifications
  - Data export
  - Account deletion

## Usage

```tsx
import {
  MessageDisplay,
  SettingsTabs,
  PersonalInformationTab,
  ChangePasswordTab,
  PrivacySecurityTab
} from "@/components/settings";

// Use in your Settings page
<SettingsTabs activeTab={activeTab} onTabChange={setActiveTab} />
<PersonalInformationTab 
  personalInfo={personalInfo}
  onPersonalInfoChange={handleChange}
  onSave={handleSave}
  isLoading={isLoading}
/>
```

## Benefits

1. **Modularity**: Each component has a single responsibility
2. **Reusability**: Components can be used in other parts of the app
3. **Maintainability**: Easier to update and debug individual features
4. **Testability**: Each component can be tested independently
5. **Code Organization**: Clear separation of concerns
6. **Type Safety**: Full TypeScript support with proper interfaces

## File Size Reduction

- **Original Settings.tsx**: ~505 lines
- **New Settings.tsx**: ~120 lines (76% reduction)
- **Total components**: ~400 lines (distributed across 5 files)

This structure makes the codebase much more manageable and follows React best practices for component composition.
