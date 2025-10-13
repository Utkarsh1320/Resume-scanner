# Testing the Resume API Integration

## Prerequisites
1. Backend server running on the configured `VITE_BACKEND_URL_DEV`
2. MongoDB database accessible
3. User authenticated with `userId` stored in localStorage

## Manual Testing Steps

### 1. Test Fetch User Resumes
**Expected Behavior:**
- Navigate to `/my-resumes` page
- Loading spinner should appear briefly
- List of user's resumes should display
- Each resume card shows company name, job title, status, and dates

**Testing:**
```javascript
// Open browser console on MyResumes page
// Check Redux state
console.log(store.getState().userResumes)
// Should show: { resumes: [...], isLoading: false, error: null, lastFetched: "..." }
```

### 2. Test Search Functionality
**Steps:**
1. Type company name or job title in search box
2. Results should filter in real-time
3. Clear search to see all resumes again

### 3. Test Status Filter
**Steps:**
1. Select "Applied" from status dropdown
2. Only resumes with "applied" status should show
3. Select "All Status" to see all resumes

### 4. Test Refresh
**Steps:**
1. Click the "Refresh" button
2. Loading spinner should animate
3. Fresh data should load from backend

### 5. Test Delete Resume
**Steps:**
1. Click delete icon on any resume card
2. Confirmation dialog should appear
3. Confirm deletion
4. Resume should disappear from list
5. Backend should delete from database

**Verify in MongoDB:**
```javascript
db.resumes.findOne({ _id: ObjectId("deleted_resume_id") })
// Should return null
```

### 6. Test Status Update
**Steps:**
1. Change status dropdown on a resume card
2. Status should update immediately in UI
3. Backend should persist the change

**Verify in MongoDB:**
```javascript
db.resumes.findOne({ _id: ObjectId("resume_id") })
// Should show updated status
```

### 7. Test Error Handling
**Test 401 Unauthorized:**
1. Clear localStorage: `localStorage.removeItem('userId')`
2. Refresh page
3. Error alert should display: "User not authenticated"

**Test Network Error:**
1. Stop backend server
2. Click refresh button
3. Error alert should display with appropriate message
4. Dismiss button should clear the error

### 8. Test Loading States
**Steps:**
1. Open Network tab in DevTools
2. Throttle network to "Slow 3G"
3. Refresh the page
4. Loading spinner should be visible during fetch
5. Once loaded, resumes should display

## API Endpoint Testing

### Using cURL

#### Fetch Resumes
```bash
curl -X GET "http://localhost:8000/resume/user/list?user_id=YOUR_USER_ID"
```

**Expected Response:**
```json
{
  "success": true,
  "resumes": [
    {
      "id": "resume_id_here",
      "companyName": "Company Name",
      "jobTitle": "Job Title",
      "status": "in-progress",
      "createdAt": "2024-01-15T10:30:00",
      "updatedAt": "2024-01-15T10:30:00",
      "matchingScore": 85
    }
  ],
  "count": 1
}
```

#### Delete Resume
```bash
curl -X DELETE "http://localhost:8000/resume/{resume_id}?user_id=YOUR_USER_ID"
```

**Expected Response:**
```json
{
  "success": true,
  "message": "Resume deleted successfully"
}
```

#### Update Status
```bash
curl -X PATCH "http://localhost:8000/resume/{resume_id}/status" \
  -H "Content-Type: application/json" \
  -d '{"status": "applied", "user_id": "YOUR_USER_ID"}'
```

**Expected Response:**
```json
{
  "success": true,
  "message": "Resume status updated successfully"
}
```

## Redux DevTools Testing

### Check State Updates

1. **Initial Load:**
   - `userResumes.isLoading`: true → false
   - `userResumes.resumes`: [] → [array of resumes]
   - `userResumes.error`: null

2. **After Delete:**
   - Deleted resume removed from array
   - Count decreases by 1

3. **After Status Update:**
   - Specific resume's status updated
   - `updatedAt` timestamp updated

### Actions to Verify

- `userResumes/fetchUserResumes/pending`
- `userResumes/fetchUserResumes/fulfilled`
- `userResumes/deleteUserResume/fulfilled`
- `userResumes/updateResumeStatus/fulfilled`

## Common Issues and Troubleshooting

### Issue: "User not authenticated" error
**Solution:** Ensure `userId` is stored in localStorage
```javascript
localStorage.setItem('userId', 'your_user_id_here')
```

### Issue: Empty resume list but resumes exist
**Solution:** 
1. Check user_id in MongoDB matches localStorage userId
2. Verify backend connection
3. Check browser console for errors

### Issue: Status update doesn't persist
**Solution:**
1. Check PATCH endpoint is working
2. Verify MongoDB write permissions
3. Check network tab for failed requests

### Issue: Delete doesn't remove from database
**Solution:**
1. Verify DELETE endpoint receives correct resume_id
2. Check MongoDB connection
3. Verify user owns the resume

## Performance Testing

### Load Test
Create multiple resumes (10, 50, 100) and verify:
- Page loads quickly
- Search/filter remains responsive
- No memory leaks (check browser task manager)

### Network Test
- Test on slow 3G connection
- Verify loading states work properly
- Check for timeout errors

## Security Testing

### Test Unauthorized Access
1. Try to delete resume with different user_id
2. Should return 403 Forbidden

### Test Invalid Data
1. Send invalid resume_id
2. Should return 400 Bad Request

### Test Invalid Status
1. Send invalid status value
2. Should return 400 with validation error

## Integration Testing Checklist

- [ ] Fetch resumes on mount
- [ ] Display loading spinner
- [ ] Show error alerts
- [ ] Search filters correctly
- [ ] Status filter works
- [ ] Refresh button updates data
- [ ] Delete removes resume
- [ ] Status update persists
- [ ] Error can be dismissed
- [ ] Proper authentication check
- [ ] Ownership verification
- [ ] Invalid input handling

