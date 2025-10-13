# Resume API Architecture Overview

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         FRONTEND (React)                         │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌─────────────────────────────────────────────────────────┐    │
│  │              MyResumes.tsx (Component)                   │    │
│  │  ┌─────────────────────────────────────────────────┐    │    │
│  │  │  • Search Input                                  │    │    │
│  │  │  • Status Filter Dropdown                        │    │    │
│  │  │  • Refresh Button                                │    │    │
│  │  │  • Resume Cards Grid                             │    │    │
│  │  │  • Error Alert                                   │    │    │
│  │  │  • Loading Spinner                               │    │    │
│  │  └─────────────────────────────────────────────────┘    │    │
│  │                          │                                │    │
│  │                          │ uses                          │    │
│  │                          ▼                                │    │
│  │  ┌─────────────────────────────────────────────────┐    │    │
│  │  │        useUserResumes() Hook                     │    │    │
│  │  │  ┌─────────────────────────────────────────┐    │    │    │
│  │  │  │  • resumes                               │    │    │    │
│  │  │  │  • isLoading                             │    │    │    │
│  │  │  │  • error                                 │    │    │    │
│  │  │  │  • handleDeleteResume()                  │    │    │    │
│  │  │  │  • handleStatusChange()                  │    │    │    │
│  │  │  │  • refreshResumes()                      │    │    │    │
│  │  │  │  • clearErrorState()                     │    │    │    │
│  │  │  └─────────────────────────────────────────┘    │    │    │
│  │  └─────────────────────────────────────────────────┘    │    │
│  └─────────────────────────────────────────────────────────┘    │
│                                                                   │
│                          │ dispatches                             │
│                          ▼                                        │
│  ┌─────────────────────────────────────────────────────────┐    │
│  │              Redux Store                                 │    │
│  │  ┌─────────────────────────────────────────────────┐    │    │
│  │  │  userResumesSlice                               │    │    │
│  │  │  ┌─────────────────────────────────────────┐   │    │    │
│  │  │  │  State:                                  │   │    │    │
│  │  │  │    • resumes: UserResume[]               │   │    │    │
│  │  │  │    • isLoading: boolean                  │   │    │    │
│  │  │  │    • error: string | null                │   │    │    │
│  │  │  │    • lastFetched: string | null          │   │    │    │
│  │  │  │                                          │   │    │    │
│  │  │  │  Async Thunks:                           │   │    │    │
│  │  │  │    • fetchUserResumes                    │   │    │    │
│  │  │  │    • deleteUserResume                    │   │    │    │
│  │  │  │    • updateResumeStatus                  │   │    │    │
│  │  │  │                                          │   │    │    │
│  │  │  │  Reducers:                               │   │    │    │
│  │  │  │    • clearError                          │   │    │    │
│  │  │  │    • clearResumes                        │   │    │    │
│  │  │  └─────────────────────────────────────────┘   │    │    │
│  │  └─────────────────────────────────────────────────┘    │    │
│  └─────────────────────────────────────────────────────────┘    │
│                                                                   │
└───────────────────────────────┬───────────────────────────────────┘
                                │ Axios HTTP Requests
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│                    BACKEND (FastAPI)                             │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌─────────────────────────────────────────────────────────┐    │
│  │              resume/routes.py (Router)                   │    │
│  │                                                           │    │
│  │  GET  /resume/user/list?user_id={id}                     │    │
│  │       ↓ calls                                             │    │
│  │       get_user_resumes(user_id) → List[Resume]           │    │
│  │                                                           │    │
│  │  DELETE  /resume/{resume_id}?user_id={id}                │    │
│  │       ↓ validates ownership                               │    │
│  │       resumes_collection.delete_one()                     │    │
│  │                                                           │    │
│  │  PATCH  /resume/{resume_id}/status                        │    │
│  │       ↓ validates status & ownership                      │    │
│  │       resumes_collection.update_one()                     │    │
│  │                                                           │    │
│  └─────────────────────────────────────────────────────────┘    │
│                          │                                        │
│                          │ calls                                  │
│                          ▼                                        │
│  ┌─────────────────────────────────────────────────────────┐    │
│  │              resume/service.py                           │    │
│  │                                                           │    │
│  │  async def get_user_resumes(user_id, limit):             │    │
│  │    • Find resumes by user_id                             │    │
│  │    • Sort by created_at DESC                             │    │
│  │    • Format for frontend                                 │    │
│  │    • Return List[FormattedResume]                        │    │
│  │                                                           │    │
│  │  async def process_resume_upload(...):                   │    │
│  │    • Sets default status: "in-progress"                  │    │
│  │    • Creates resume document                             │    │
│  │    • Saves to MongoDB                                    │    │
│  │                                                           │    │
│  └─────────────────────────────────────────────────────────┘    │
│                          │                                        │
└──────────────────────────┼────────────────────────────────────────┘
                          │ MongoDB Queries
                          ▼
┌─────────────────────────────────────────────────────────────────┐
│                    DATABASE (MongoDB)                            │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌─────────────────────────────────────────────────────────┐    │
│  │              resumes Collection                          │    │
│  │                                                           │    │
│  │  {                                                        │    │
│  │    "_id": ObjectId,                                       │    │
│  │    "user_id": string,                                     │    │
│  │    "filename": string,                                    │    │
│  │    "text_content": string,                                │    │
│  │    "job_title": string,                                   │    │
│  │    "company": string,                                     │    │
│  │    "job_description": string,                             │    │
│  │    "structured_data": {...},                              │    │
│  │    "matching_score": number,                              │    │
│  │    "keywords": {...},                                     │    │
│  │    "status": "applied" | "in-progress" | "rejected",      │    │
│  │    "created_at": DateTime,                                │    │
│  │    "updated_at": DateTime                                 │    │
│  │  }                                                        │    │
│  │                                                           │    │
│  │  Indexes:                                                 │    │
│  │    • user_id (for fast user queries)                      │    │
│  │    • created_at (for sorting)                             │    │
│  │                                                           │    │
│  └─────────────────────────────────────────────────────────┘    │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘
```

## Data Flow Sequences

### 1. Fetch Resumes Flow

```
User navigates to /my-resumes
    ↓
MyResumes component mounts
    ↓
useUserResumes hook executes useEffect
    ↓
dispatch(fetchUserResumes())
    ↓
Action: fetchUserResumes/pending
    ↓
State: isLoading = true
    ↓
UI: Shows loading spinner
    ↓
API Call: GET /resume/user/list?user_id={id}
    ↓
Backend: get_user_resumes(user_id)
    ↓
MongoDB: db.resumes.find({user_id}).sort({created_at: -1})
    ↓
Backend: Format and return resumes
    ↓
Action: fetchUserResumes/fulfilled
    ↓
State: resumes = data, isLoading = false
    ↓
UI: Displays resume cards
```

### 2. Delete Resume Flow

```
User clicks delete button on resume card
    ↓
Confirmation dialog appears
    ↓
User confirms deletion
    ↓
handleDeleteResume(resumeId)
    ↓
dispatch(deleteUserResume(resumeId))
    ↓
Action: deleteUserResume/pending
    ↓
API Call: DELETE /resume/{resumeId}?user_id={id}
    ↓
Backend: Validate ownership
    ↓
MongoDB: db.resumes.delete_one({_id: ObjectId(resumeId)})
    ↓
Backend: Return success response
    ↓
Action: deleteUserResume/fulfilled
    ↓
State: resumes = resumes.filter(r => r.id !== resumeId)
    ↓
UI: Resume card removed from grid
```

### 3. Update Status Flow

```
User changes status dropdown
    ↓
handleStatusChange(resumeId, newStatus)
    ↓
dispatch(updateResumeStatus({id, status}))
    ↓
Action: updateResumeStatus/pending
    ↓
API Call: PATCH /resume/{id}/status
            Body: {status, user_id}
    ↓
Backend: Validate status value
    ↓
Backend: Validate ownership
    ↓
MongoDB: db.resumes.update_one(
           {_id: ObjectId(id)},
           {$set: {status, updated_at}}
         )
    ↓
Backend: Return success response
    ↓
Action: updateResumeStatus/fulfilled
    ↓
State: Update specific resume's status and updatedAt
    ↓
UI: Resume card shows new status immediately
```

## Type Definitions

### Frontend Types

```typescript
// UserResume (frontend)
interface UserResume {
  id: string;
  companyName: string;
  jobTitle: string;
  status: 'applied' | 'in-progress' | 'rejected';
  createdAt: string;
  updatedAt: string;
  matchingScore: number;
}

// State
interface UserResumesState {
  resumes: UserResume[];
  isLoading: boolean;
  error: string | null;
  lastFetched: string | null;
}
```

### Backend Types

```python
# Resume Document (MongoDB)
{
  "_id": ObjectId,
  "user_id": str,
  "filename": str,
  "text_content": str,
  "job_title": str,
  "company": str,
  "job_description": str,
  "structured_data": dict,
  "matching_score": float,
  "keywords": dict,
  "status": str,  # "applied" | "in-progress" | "rejected"
  "created_at": datetime,
  "updated_at": datetime
}
```

## Security Flow

```
Frontend Request
    ↓
Extracts user_id from localStorage
    ↓
Includes user_id in request (query param or body)
    ↓
Backend receives request
    ↓
Validates user_id format
    ↓
Queries database with user_id
    ↓
Verifies resource ownership
    ↓
    ├─ Owned by user → Process request
    └─ Not owned → Return 403 Forbidden
```

## Error Handling Flow

```
API Request Fails
    ↓
Axios catches error
    ↓
Check if AxiosError
    ↓
    ├─ Yes → Extract error.response?.data?.detail
    └─ No → Use generic error message
    ↓
rejectWithValue(errorMessage)
    ↓
Action: thunk/rejected
    ↓
State: error = errorMessage
    ↓
UI: Display error in Alert component
    ↓
User clicks dismiss
    ↓
dispatch(clearError())
    ↓
State: error = null
    ↓
UI: Alert disappears
```

## Performance Considerations

1. **Caching**: `lastFetched` timestamp allows smart refresh logic
2. **Pagination**: Ready for implementation (limit parameter exists)
3. **Optimistic Updates**: Status changes update UI immediately
4. **Indexed Queries**: MongoDB indexes on user_id and created_at
5. **Lazy Loading**: Resumes fetch only when component mounts

## Scalability

- **Horizontal Scaling**: Stateless API endpoints
- **Database Optimization**: Indexes on frequently queried fields
- **Caching Layer**: Can add Redis for frequently accessed resumes
- **CDN**: Static assets can be served from CDN
- **Load Balancing**: FastAPI supports multiple workers

## Monitoring Points

1. **API Response Times**: Track GET/DELETE/PATCH latency
2. **Error Rates**: Monitor 4xx and 5xx responses
3. **Database Queries**: Monitor slow queries
4. **Frontend Errors**: Track Redux action failures
5. **User Actions**: Track delete/update frequencies

