# Resume List API Implementation

## Overview
This document describes the implementation of the thunk API for fetching and managing user resumes in the MyResumes page.

## Frontend Implementation

### 1. Redux Slice (`userResumesSlice.ts`)
Created a new Redux slice to manage user resumes state with the following features:

#### State Structure
```typescript
interface UserResumesState {
  resumes: UserResume[];
  isLoading: boolean;
  error: string | null;
  lastFetched: string | null;
}
```

#### Async Thunks
- **`fetchUserResumes`**: Fetches all resumes for the authenticated user
  - GET `/resume/user/list`
  - Passes `user_id` from localStorage as query parameter
  
- **`deleteUserResume`**: Deletes a specific resume
  - DELETE `/resume/{resume_id}`
  - Passes `user_id` as query parameter
  
- **`updateResumeStatus`**: Updates resume status (applied/in-progress/rejected)
  - PATCH `/resume/{resume_id}/status`
  - Sends `status` and `user_id` in request body

### 2. Custom Hook (`useUserResumes.ts`)
Created a reusable hook that:
- Automatically fetches resumes on component mount
- Provides actions for delete, status update, and refresh
- Manages loading and error states
- Offers error clearing functionality

### 3. Store Configuration
Updated `store.ts` to include the new `userResumesSlice`:
```typescript
reducer: {
  auth: authSlice,
  resumeDetails: resumeDetailsSlice,
  resumeEditor: resumeEditorSlice,
  userResumes: userResumesSlice  // New slice
}
```

### 4. MyResumes Component Updates
Enhanced the MyResumes page to:
- Use real API data instead of dummy data
- Display loading states with spinner
- Show error alerts with dismiss functionality
- Include refresh button to manually reload data
- Maintain search and filter functionality
- Properly handle delete and status change operations

## Backend Implementation

### 1. New Endpoints Added to `resume/routes.py`

#### DELETE `/resume/{resume_id}`
Deletes a resume for the authenticated user.

**Query Parameters:**
- `user_id`: User ID from localStorage

**Security:**
- Validates resume ownership before deletion
- Returns 403 if user doesn't own the resume
- Returns 404 if resume not found

**Response:**
```json
{
  "success": true,
  "message": "Resume deleted successfully"
}
```

#### PATCH `/resume/{resume_id}/status`
Updates the status of a resume.

**Request Body:**
```json
{
  "status": "applied" | "in-progress" | "rejected",
  "user_id": "user_id_here"
}
```

**Security:**
- Validates resume ownership
- Validates status value against allowed statuses
- Returns 403 if unauthorized

**Response:**
```json
{
  "success": true,
  "message": "Resume status updated successfully"
}
```

### 2. Service Updates (`resume/service.py`)

#### `process_resume_upload`
- Now includes default `status: "in-progress"` for new resumes

#### `get_user_resumes`
- Returns status from database (defaults to "in-progress" if not set)
- Properly formats response for frontend consumption

## Data Flow

### Fetching Resumes
1. User navigates to MyResumes page
2. `useUserResumes` hook triggers `fetchUserResumes` thunk
3. API call to `/resume/user/list?user_id={userId}`
4. Backend queries MongoDB for user's resumes
5. Formatted data returned to frontend
6. Redux state updated with resumes
7. Component re-renders with data

### Deleting a Resume
1. User clicks delete button on resume card
2. Confirmation dialog appears (handled by ResumeCard)
3. `handleDeleteResume` dispatches `deleteUserResume` thunk
4. API call to DELETE `/resume/{resume_id}?user_id={userId}`
5. Backend validates ownership and deletes
6. Success response triggers state update
7. Resume removed from UI

### Updating Status
1. User changes status dropdown
2. `handleStatusChange` dispatches `updateResumeStatus` thunk
3. API call to PATCH `/resume/{resume_id}/status`
4. Backend validates and updates status
5. Success response updates local state
6. UI reflects new status immediately

## Error Handling

### Frontend
- Network errors caught and displayed in Alert component
- User can dismiss errors
- Loading states prevent duplicate requests
- Optimistic updates for better UX

### Backend
- Input validation (resume_id, status values)
- Ownership verification
- Proper HTTP status codes
- Descriptive error messages

## Security Considerations

1. **Authentication**: All endpoints require `user_id` from localStorage
2. **Authorization**: Backend verifies resume ownership before operations
3. **Validation**: 
   - Resume IDs validated as proper ObjectIds
   - Status values validated against allowed list
   - User IDs checked against resume ownership

## Testing Checklist

- [ ] Fetch resumes on page load
- [ ] Display loading spinner while fetching
- [ ] Show error message if fetch fails
- [ ] Refresh button updates resume list
- [ ] Search functionality works with API data
- [ ] Filter by status works correctly
- [ ] Delete resume removes from list
- [ ] Update status changes resume status
- [ ] Error alert can be dismissed
- [ ] Unauthorized access returns 403
- [ ] Invalid resume ID returns 400

## Future Enhancements

1. Add pagination for large resume lists
2. Implement resume duplication feature
3. Add bulk operations (delete multiple, change status for multiple)
4. Include resume preview thumbnails
5. Add sorting options (by date, score, company)
6. Implement resume sharing functionality
7. Add export/download resume functionality

