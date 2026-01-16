import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { GeneralProvider, useAuth } from './context/GeneralContext';
import Navbar from './components/Navbar';
import AnimatedPage from './components/AnimatedPage';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import BrowseJobs from './pages/freelancer/BrowseJobs';
import MyApplications from './pages/freelancer/MyApplications';
import FreelancerProfile from './pages/freelancer/FreelancerProfile';
import PostJob from './pages/client/PostJob';
import MyProjects from './pages/client/MyProjects';
import ClientProfile from './pages/client/ClientProfile';
import ProjectDetails from './pages/ProjectDetails';
import Messages from './pages/Messages';
import Dashboard from './pages/Dashboard';
import StyleGuide from './pages/StyleGuide';

// Protected Route Component
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { token, user } = useAuth();
  
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  
  if (allowedRoles && !allowedRoles.includes(user?.role)) {
    return <Navigate to="/" replace />;
  }
  
  return children;
};

function AppRoutes() {
  const { theme } = useAuth();

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  return (
    <div className="App bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-300">
      <Navbar />
      <Routes>
        <Route path="/" element={<AnimatedPage><Landing /></AnimatedPage>} />
        <Route path="/login" element={<AnimatedPage><Login /></AnimatedPage>} />
        <Route path="/register" element={<AnimatedPage><Register /></AnimatedPage>} />
        <Route path="/style-guide" element={<AnimatedPage><StyleGuide /></AnimatedPage>} />
        
        {/* Freelancer Routes */}
        <Route path="/freelancer/browse-jobs" element={
          <ProtectedRoute allowedRoles={['freelancer']}>
            <AnimatedPage><BrowseJobs /></AnimatedPage>
          </ProtectedRoute>
        } />
        <Route path="/freelancer/my-applications" element={
          <ProtectedRoute allowedRoles={['freelancer']}>
            <AnimatedPage><MyApplications /></AnimatedPage>
          </ProtectedRoute>
        } />
        <Route path="/freelancer/profile" element={
          <ProtectedRoute allowedRoles={['freelancer']}>
            <AnimatedPage><FreelancerProfile /></AnimatedPage>
          </ProtectedRoute>
        } />
        
        {/* Client Routes */}
        <Route path="/client/post-job" element={
          <ProtectedRoute allowedRoles={['client']}>
            <AnimatedPage><PostJob /></AnimatedPage>
          </ProtectedRoute>
        } />
        <Route path="/client/my-projects" element={
          <ProtectedRoute allowedRoles={['client']}>
            <AnimatedPage><MyProjects /></AnimatedPage>
          </ProtectedRoute>
        } />
        <Route path="/client/profile" element={
          <ProtectedRoute allowedRoles={['client']}>
            <AnimatedPage><ClientProfile /></AnimatedPage>
          </ProtectedRoute>
        } />
        
        {/* Shared Routes */}
        <Route path="/project/:id" element={
          <ProtectedRoute>
            <AnimatedPage><ProjectDetails /></AnimatedPage>
          </ProtectedRoute>
        } />
        <Route path="/messages" element={
          <ProtectedRoute>
            <AnimatedPage><Messages /></AnimatedPage>
          </ProtectedRoute>
        } />
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <AnimatedPage><Dashboard /></AnimatedPage>
          </ProtectedRoute>
        } />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <GeneralProvider>
      <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <AppRoutes />
      </Router>
    </GeneralProvider>
  );
}

export default App;