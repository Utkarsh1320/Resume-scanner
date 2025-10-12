# 🚀 Quick Start Guide - Resume Editor

## Prerequisites

- **Node.js** 18+ 
- **Python** 3.10+
- **MongoDB** (local or cloud)

---

## ⚡ 5-Minute Setup

### 1. Install Backend Dependencies

```bash
cd backend
pip install -r requirements.txt
python -m spacy download en_core_web_sm
```

### 2. Install Frontend Dependencies

```bash
cd frontend
npm install
```

### 3. Configure Environment

Create `backend/.env`:
```env
MONGODB_URL=mongodb://localhost:27017
DATABASE_NAME=resume_db
JWT_SECRET=your_secret_key_here
```

Create `frontend/.env`:
```env
VITE_BACKEND_URL_DEV=http://localhost:8000
```

### 4. Start Backend

```bash
cd backend
uvicorn app.main:app --reload
```

✅ Backend running on http://localhost:8000

### 5. Start Frontend

```bash
cd frontend
npm run dev
```

✅ Frontend running on http://localhost:5173

---

## 🎯 Using the Application

### Step 1: Register/Login
1. Go to http://localhost:5173
2. Click "Sign Up" or "Login"
3. Enter credentials

### Step 2: Tailor Resume
1. Click "**Tailor Resume**" in sidebar
2. Fill in the form:
   - **Job Title**: "Software Engineer"
   - **Company**: "Google"
   - **Job Description**: Paste job posting
   - **Resume**: Upload PDF or paste text
3. Click "**Upload Resume**"

### Step 3: Watch the Magic ✨
- Resume is parsed automatically
- Matching score calculated
- Keywords extracted
- Editor opens with structured resume

### Step 4: Edit Resume
- Click any field to edit
- Add work experience: Click "**+ Add Work Experience**"
- Add bullets: Click "**+ Add Bullet Point**"
- Delete sections: Hover and click **X**

### Step 5: Save
- Click "**Save**" button
- Resume saved to database

---

## 🧪 Test with Sample Data

### Sample Job Description
```
We are looking for a Senior Software Engineer with expertise in:
- React and TypeScript
- Python and Django
- AWS and Docker
- RESTful APIs
- Microservices architecture

Requirements:
- 5+ years of experience
- Bachelor's degree in Computer Science
- Strong problem-solving skills
```

### Sample Resume Text
```
John Doe
San Francisco, CA | john@example.com | (555) 123-4567
linkedin.com/in/johndoe

EDUCATION
Stanford University
BS Computer Science
Stanford, CA
Graduation Date: May 2018

WORK EXPERIENCE
Google
Senior Software Engineer
Mountain View, CA
June 2018 - Present
• Built microservices using Python and Docker
• Developed React frontend with TypeScript
• Deployed on AWS with 99.9% uptime
• Led team of 5 engineers

PROJECTS
Open Source Contributions
React Component Library
Remote
January 2020 - Present
• Created 50+ reusable components
• 1000+ GitHub stars
• Used by 100+ projects
```

---

## 🎨 What You Should See

### After Upload:
1. **Success message**: "Resume processed successfully"
2. **Auto-navigation** to editor
3. **Resume sections** populated:
   - ✅ Header: John Doe, contact info
   - ✅ Education: Stanford University
   - ✅ Work: Google, Senior Software Engineer
   - ✅ Projects: React Component Library

### Matching Score (Top Right):
- **Score**: ~75-85/100
- **Color**: Yellow/Green

### Keywords (Below Score):
- ✅ **react**: 2 (green)
- ✅ **python**: 2 (green)
- ✅ **typescript**: 1 (green)
- ✅ **aws**: 1 (green)
- ✅ **docker**: 1 (green)
- ❌ **django**: 0 (red)

---

## 🔍 API Documentation

Visit: http://localhost:8000/docs

Interactive Swagger UI with all endpoints:
- POST `/resume/upload`
- GET `/resume/{id}`
- PUT `/resume/{id}`
- GET `/resume/user/list`

---

## 🐛 Troubleshooting

### Backend Issues

**Error: spaCy model not found**
```bash
python -m spacy download en_core_web_sm
```

**Error: MongoDB connection failed**
- Check MongoDB is running: `mongod --version`
- Update connection string in `.env`

**Error: Module not found**
```bash
cd backend
pip install -r requirements.txt
```

### Frontend Issues

**Error: Cannot connect to backend**
- Check backend is running on port 8000
- Verify `VITE_BACKEND_URL_DEV` in `.env`

**Error: Dependencies not installed**
```bash
cd frontend
npm install
```

**Error: React not rendering**
- Clear browser cache
- Check console for errors

---

## 📝 Verify Installation

### Backend Health Check
```bash
curl http://localhost:8000/docs
```
Should return Swagger UI page

### Test Upload Endpoint
```bash
curl -X POST http://localhost:8000/resume/upload \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -F "jobTitle=Test" \
  -F "company=TestCo" \
  -F "jobDescription=Test desc" \
  -F "resumeText=Test resume"
```

### Frontend Check
1. Open http://localhost:5173
2. Should see landing page
3. Check browser console (no errors)

---

## 📚 Next Steps

1. **Read Documentation**:
   - `COMPLETE_IMPLEMENTATION_SUMMARY.md`
   - `backend/RESUME_API_IMPLEMENTATION.md`
   - `frontend/RESUME_EDITOR_IMPLEMENTATION.md`

2. **Explore Features**:
   - Edit different sections
   - Try different resume formats
   - Test keyword matching

3. **Customize**:
   - Modify parsing rules in `backend/app/resume/parser.py`
   - Adjust matching algorithm in `backend/app/resume/matching.py`
   - Style editor in `frontend/src/components/resume-editor/`

---

## 🎉 You're All Set!

The Resume Editor is now running and ready to use!

**Try it out**:
1. Upload a resume
2. See it parsed automatically
3. Check the matching score
4. Edit and save changes

**Need Help?**
- Check API docs: http://localhost:8000/docs
- Review `COMPLETE_IMPLEMENTATION_SUMMARY.md`
- Look at component README files

**Enjoy building amazing resumes! 🚀**

