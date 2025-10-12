# Resume Editor Components

A comprehensive Word-like resume editor with predefined sections, full editing capabilities, matching score display, and keyword analysis.

## Overview

The Resume Editor provides a professional, document-style interface for editing resumes with:
- Predefined resume format (Header, Education, Work Experience, Projects)
- Click-to-edit functionality for all fields
- Add/remove entries within each section
- Real-time matching score display
- Keyword presence/absence analysis
- Auto-save capabilities

## Component Structure

### Core Components

#### `ResumeDocument.tsx`
Main document container that composes all resume sections.
- Displays the full resume in a Word-like layout
- Coordinates all section components
- Handles add/update/delete actions

#### `ResumeEditorHeader.tsx`
Top navigation bar with actions.
- Back button to return to My Resumes
- Save button (with loading state)
- Export PDF button

### Resume Sections

#### `ResumeHeader.tsx`
Editable header section with contact information.
- Name (large, bold, centered)
- Location, phone, email, LinkedIn

#### `EducationSection.tsx`
Education history section.
- Multiple education entries
- Fields: University, Degree, Location, Graduation Date
- Add/remove education entries
- Minimum 1 entry required

#### `WorkExperienceSection.tsx`
Work experience section with bullet points.
- Multiple work entries
- Fields: Company, Job Title, Location, Start Date, End Date
- Bullet points for each job (add/remove individual bullets)
- Add/remove work entries
- Minimum 1 entry required

#### `ProjectExperienceSection.tsx`
Project experience section.
- Multiple project entries
- Fields: Organization, Title, Location, Start Date, End Date
- Experience lines for each project (add/remove individual lines)
- Add/remove project entries
- Minimum 1 entry required

### Utility Components

#### `EditableField.tsx`
Click-to-edit text field component.
- Click to activate editing mode
- Enter/Blur to save
- Escape to cancel
- Supports single-line and multi-line
- Placeholder text support

Props:
```typescript
{
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  style?: React.CSSProperties;
  multiline?: boolean;
}
```

#### `AddButton.tsx`
Reusable button for adding new entries.
- Plus icon with label
- Dashed border style
- Multiple sizes (sm, md, lg)

Props:
```typescript
{
  onClick: () => void;
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'outline' | 'ghost';
}
```

#### `DeleteButton.tsx`
Reusable delete button with X icon.
- Appears on hover
- Red color scheme
- Small, unobtrusive design

Props:
```typescript
{
  onClick: () => void;
  size?: 'sm' | 'md';
}
```

#### `SectionTitle.tsx`
Formatted section heading with optional icon.
- Bold, uppercase styling
- Bottom border
- Optional icon support

Props:
```typescript
{
  children: React.ReactNode;
  icon?: React.ReactNode;
}
```

### Sidebar Components

#### `MatchingScoreCard.tsx`
Circular progress indicator showing resume match score.
- Animated circular progress bar
- Color-coded based on score:
  - Red: < 50%
  - Yellow: 50-75%
  - Green: > 75%
- Displays score out of max (default 100)

Props:
```typescript
{
  score: number;
  maxScore?: number; // default: 100
}
```

#### `KeywordAnalysisCard.tsx`
Displays keyword presence/absence with visual indicators.
- Green background + checkmark for present keywords (count > 0)
- Red background + X mark for missing keywords (count = 0)
- Shows keyword count
- Scrollable list

Props:
```typescript
{
  keywords: { [keyword: string]: number };
}
```

## State Management

### Redux Slice
Located at: `frontend/src/store/slice/resumeEditorSlice.ts`

**State Structure:**
```typescript
{
  resumeData: ResumeData | null;
  matchingScore: number;
  keywords: KeywordAnalysis;
  isLoading: boolean;
  isSaving: boolean;
  error: string | null;
  selectedResumeId: string | null;
}
```

**Available Actions:**

Header:
- `updateHeader(data: Partial<ResumeHeader>)`

Education:
- `addEducation(education: Education)`
- `updateEducation(id: string, data: Partial<Education>)`
- `deleteEducation(id: string)`

Work Experience:
- `addWorkExperience(work: WorkExperience)`
- `updateWorkExperience(id: string, data: Partial<WorkExperience>)`
- `deleteWorkExperience(id: string)`
- `addBulletPoint(workId: string, bullet: string)`
- `updateBulletPoint(workId: string, bulletIndex: number, text: string)`
- `deleteBulletPoint(workId: string, bulletIndex: number)`

Projects:
- `addProjectExperience(project: ProjectExperience)`
- `updateProjectExperience(id: string, data: Partial<ProjectExperience>)`
- `deleteProjectExperience(id: string)`
- `addProjectLine(projectId: string, experience: string)`
- `updateProjectLine(projectId: string, lineIndex: number, text: string)`
- `deleteProjectLine(projectId: string, lineIndex: number)`

Async Actions:
- `loadResumeData(resumeId: string)` - Fetch resume from API
- `saveResumeData(resumeId: string, data: ResumeData)` - Save to API

### Custom Hook
Located at: `frontend/src/hooks/useResumeEditor.ts`

Provides easy access to state and actions:
```typescript
const {
  resumeData,
  matchingScore,
  keywords,
  isLoading,
  isSaving,
  error,
  loadResumeData,
  saveResumeData,
  updateHeader,
  addEducation,
  updateEducation,
  deleteEducation,
  // ... all other actions
} = useResumeEditor();
```

## API Integration

### Mock API
Located at: `frontend/src/services/resumeEditorApi.ts`

**Available Functions:**
- `fetchResumeData(resumeId: string)` - Get resume with score and keywords
- `fetchMatchingScore(resumeId: string)` - Get score only
- `fetchKeywordAnalysis(resumeId: string)` - Get keywords only
- `updateResumeData(resumeId: string, data: ResumeData)` - Save resume
- `exportResumePDF(resumeId: string)` - Export as PDF (planned)

### Data Structure

```typescript
{
  id: string;
  header: {
    name: string;
    location: string;
    phone: string;
    email: string;
    linkedin: string;
  };
  education: Array<{
    id: string;
    university: string;
    degree: string;
    location: string;
    graduationDate: string;
  }>;
  workExperience: Array<{
    id: string;
    company: string;
    jobTitle: string;
    location: string;
    startDate: string;
    endDate: string;
    bullets: string[];
  }>;
  projectExperience: Array<{
    id: string;
    organization: string;
    title: string;
    location: string;
    startDate: string;
    endDate: string;
    experiences: string[];
  }>;
}
```

### Keyword Analysis Format
```typescript
{
  "java": 0,      // Missing keyword
  "python": 3,    // Present 3 times
  "react": 5,     // Present 5 times
  "aws": 0        // Missing keyword
}
```

## Usage

### Navigate to Editor
From My Resumes page, click the Edit (pencil) icon on any resume card:
```typescript
navigate(`/resume-editor/${resumeId}`)
```

### Add New Entry
Click the "Add" button in any section:
- "Add Education"
- "Add Work Experience"
- "Add Project"

### Edit Field
Click on any text field to edit. Changes save on blur or Enter key.

### Delete Entry
Hover over an entry to reveal the delete (X) button. Click to remove.
Note: Minimum 1 entry required in each section.

### Save Changes
Click "Save" button in the top-right header. Shows loading state while saving.

## Styling

### Document Style
- White background with shadow
- A4-like proportions (816px max width)
- Serif font for professional look
- Standard margins and spacing

### Color Scheme
- Primary: Blue (#3B82F6)
- Success: Green (#16A34A)
- Warning: Yellow (#CA8A04)
- Error: Red (#DC2626)
- Text: Gray (#1F2937, #4B5563, #6B7280)

### Hover Effects
- Fields highlight with light blue on hover
- Delete buttons appear on hover
- Smooth transitions

## Features

### Predefined Format
All resumes follow a consistent structure:
1. Header (Name + Contact)
2. Education
3. Work Experience
4. Project Experience

### Full Editing
- Click-to-edit any field
- Add/remove entries dynamically
- Add/remove bullet points
- Maintains minimum 1 entry per section

### Visual Feedback
- Loading states
- Error messages
- Save confirmation
- Hover effects

### Keyboard Support
- Enter: Save field
- Escape: Cancel editing
- Tab: Navigate fields

## Future Enhancements

1. Drag-and-drop reordering
2. PDF export functionality
3. Templates/themes
4. Rich text formatting
5. Undo/redo
6. Auto-save
7. Version history
8. Collaborative editing

## File Organization

```
frontend/src/components/resume-editor/
├── AddButton.tsx              - Reusable add button
├── DeleteButton.tsx           - Reusable delete button
├── EditableField.tsx          - Click-to-edit field
├── EducationSection.tsx       - Education section
├── KeywordAnalysisCard.tsx    - Keyword sidebar card
├── MatchingScoreCard.tsx      - Score sidebar card
├── ProjectExperienceSection.tsx - Projects section
├── README.md                  - This file
├── ResumeDocument.tsx         - Main document
├── ResumeEditorHeader.tsx     - Top navigation
├── ResumeHeader.tsx           - Resume header section
├── SectionTitle.tsx           - Section headings
├── WorkExperienceSection.tsx  - Work experience section
└── index.ts                   - Barrel exports
```

## Integration Points

1. **Redux Store**: `frontend/src/store/store.ts`
2. **Route**: `/resume-editor/:resumeId`
3. **Types**: `frontend/src/types/resumeEditorTypes.ts`
4. **API**: `frontend/src/services/resumeEditorApi.ts`
5. **Hook**: `frontend/src/hooks/useResumeEditor.ts`
6. **Page**: `frontend/src/pages/ResumeEditor.tsx`

