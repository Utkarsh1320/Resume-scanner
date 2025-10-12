import './App.css'
import { Provider } from 'react-redux'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Landing from './pages/landing'
import { store } from './store/store'
import Login from './pages/Login';
import Signup from './pages/Signup';
import EmailVerification from './pages/EmailVerification';
import ProtectedRoute from './components/ProtectedRoute';
import Dashboard from './pages/dashboard';
import DashboardOverview from './components/dashboard/DashboardOverview';
import MyResumes from './pages/MyResumes';
import Settings from './pages/Settings';
import HelpAndSupport from './pages/HelpAndSupport';
import ResumeEditor from './pages/ResumeEditor';

function App() {

  return (
    <Provider store={store}>
      <div className="App min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path='/login' element={<Login />} />
            <Route path='/signup' element={<Signup />} />
            <Route path='/verify-email' element={<EmailVerification />} />
            <Route path='/dashboard' element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }>
              <Route index element={<DashboardOverview />} />
              <Route path='my-resumes' element={<MyResumes />} />
              <Route path='settings' element={<Settings />} />
              <Route path='help' element={<HelpAndSupport />} />
            </Route>
            <Route path='/resume-editor/:resumeId' element={
              <ProtectedRoute>
                <ResumeEditor />
              </ProtectedRoute>
            } />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>

        </BrowserRouter>
      </div>
    </Provider>

  )
}

export default App
