# Resume API - Quick Reference Card

## 🚀 Quick Start

### Frontend Usage
```typescript
import { useUserResumes } from '@/hooks/useUserResumes';

function MyComponent() {
  const { 
    resumes,           // List of resumes
    isLoading,         // Loading state
    error,             // Error message
    handleDeleteResume,     // Delete function
    handleStatusChange,     // Update status function
    refreshResumes,         // Refresh data
    clearErrorState        // Clear error
  } = useUserResumes();
  
  // Auto-fetches on mount
  // Use resumes, handle loading/error states
}
```

### API Endpoints

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/resume/user/list?user_id={id}` | Fetch all user resumes |
| DELETE | `/resume/{resume_id}?user_id={id}` | Delete a resume |
| PATCH | `/resume/{resume_id}/status` | Update resume status |

## 📦 Redux Actions

```typescript
// Fetch resumes
dispatch(fetchUserResumes())

// Delete resume
dispatch(deleteUserResume(resumeId))

// Update status
dispatch(updateResumeStatus({ id: resumeId, status: 'applied' }))

// Clear error
dispatch(clearError())
```

## 🔧 Backend Functions

```python
# Get user resumes
resumes = await get_user_resumes(user_id, limit=50)

# Process new resume (includes default status)
resume_id = await process_resume_upload(...)
```

## 📊 Data Types

### Frontend
```typescript
interface UserResume {
  id: string;
  companyName: string;
  jobTitle: string;
  status: 'applied' | 'in-progress' | 'rejected';
  createdAt: string;
  updatedAt: string;
  matchingScore: number;
}
```

### Backend Response
```json
{
  "success": true,
  "resumes": [
    {
      "id": "resume_id",
      "companyName": "Company",
      "jobTitle": "Position",
      "status": "in-progress",
      "createdAt": "2024-01-15T10:30:00",
      "updatedAt": "2024-01-15T10:30:00",
      "matchingScore": 85
    }
  ],
  "count": 1
}
```

## 🔐 Authentication

All endpoints require `user_id`:
- Frontend: Retrieved from `localStorage.getItem('userId')`
- Backend: Validates ownership before operations

## ⚡ Common Patterns

### Loading State
```typescript
{isLoading && <LoadingSpinner />}
```

### Error Display
```typescript
{error && (
  <Alert>
    <AlertDescription>
      {error}
      <Button onClick={clearErrorState}>Dismiss</Button>
    </AlertDescription>
  </Alert>
)}
```

### Empty State
```typescript
{!isLoading && resumes.length === 0 && (
  <EmptyState message="No resumes yet" />
)}
```

## 🛠️ Testing Commands

### cURL Examples

**Fetch Resumes:**
```bash
curl "http://localhost:8000/resume/user/list?user_id=USER_ID"
```

**Delete Resume:**
```bash
curl -X DELETE "http://localhost:8000/resume/RESUME_ID?user_id=USER_ID"
```

**Update Status:**
```bash
curl -X PATCH "http://localhost:8000/resume/RESUME_ID/status" \
  -H "Content-Type: application/json" \
  -d '{"status": "applied", "user_id": "USER_ID"}'
```

## 🐛 Common Issues

| Issue | Solution |
|-------|----------|
| "User not authenticated" | Set `localStorage.setItem('userId', 'id')` |
| Empty resume list | Check user_id matches database |
| Delete fails | Verify user owns the resume |
| Status update doesn't persist | Check PATCH endpoint connection |

## 📁 File Locations

```
frontend/
├── src/
│   ├── store/slice/userResumesSlice.ts    # Redux slice
│   ├── hooks/useUserResumes.ts            # Custom hook
│   └── pages/MyResumes.tsx                # Main component

backend/
└── app/resume/
    ├── routes.py    # API endpoints
    └── service.py   # Business logic
```

## 🎯 Status Values

Valid status values:
- `"applied"` - Application submitted
- `"in-progress"` - Working on resume
- `"rejected"` - Application rejected

Default for new resumes: `"in-progress"`

## 🔄 State Flow

```
Component Mount → useEffect → fetchUserResumes() 
  → API Call → Update State → Re-render
```

## 📈 Performance Tips

1. **Avoid unnecessary re-fetches**: Check `lastFetched` timestamp
2. **Use optimistic updates**: Update UI before API confirms
3. **Implement pagination**: For large resume lists
4. **Add debounce**: To search input
5. **Cache in Redux**: Prevent duplicate fetches

## 🚨 Error Codes

| Code | Meaning |
|------|---------|
| 400 | Bad Request (invalid resume_id) |
| 403 | Forbidden (not resume owner) |
| 404 | Not Found (resume doesn't exist) |
| 500 | Server Error |

## 🔍 Debug Commands

### Check Redux State
```javascript
// In browser console
console.log(store.getState().userResumes)
```

### Check localStorage
```javascript
localStorage.getItem('userId')
```

### Check API Response
```javascript
// Network tab → XHR → Click request → Preview/Response
```

## 📝 Quick Fixes

### Reset State
```typescript
dispatch(clearResumes())
dispatch(fetchUserResumes())
```

### Force Refresh
```typescript
refreshResumes()
```

### Clear Error
```typescript
clearErrorState()
```

## 🎨 UI Components Used

- `Alert` & `AlertDescription` - Error display
- `Button` - Actions
- `Input` - Search
- `Select` - Filter dropdown
- `Card` - Resume cards
- `RefreshCw` icon - Loading spinner

## 📚 Related Documentation

- `RESUME_LIST_API_IMPLEMENTATION.md` - Full implementation guide
- `TEST_RESUME_API.md` - Testing procedures
- `RESUME_API_ARCHITECTURE.md` - System architecture
- `IMPLEMENTATION_COMPLETE.md` - Completion summary

