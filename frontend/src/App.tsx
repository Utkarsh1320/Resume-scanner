import './App.css'
import { Provider } from 'react-redux'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Landing from './pages/landing'
import { store } from './store/store'
import Login from './pages/Login';
import Signup from './pages/Signup';
import EmailVerification from './pages/EmailVerification';
import ProtectedRoute from './components/ProtectedRoute';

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
          </Routes>
          <Route path='/dashboard' element={
            <ProtectedRoute>

            </ProtectedRoute>
          } />
        </BrowserRouter>
      </div>
    </Provider>

  )
}

export default App
