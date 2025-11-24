import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import './App.css';

import MainLayout from './components/MainLayout';
import LoginPage from './components/LoginPage';
import SignupPage from './components/SignupPage';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const navigate = useNavigate();

  // Check for a logged-in user on component mount
  useEffect(() => {
    const loggedInUser = localStorage.getItem('currentUser');
    if (loggedInUser) {
      setIsAuthenticated(true);
    }
  }, []);

  const handleSignup = ({ username, password }) => {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const userExists = users.find(user => user.username === username);

    if (userExists) {
      return { success: false, message: 'Este nombre de usuario ya existe.' };
    }

    users.push({ username, password });
    localStorage.setItem('users', JSON.stringify(users));
    
    // Automatically log in the user after signup
    localStorage.setItem('currentUser', JSON.stringify({ username }));
    setIsAuthenticated(true);
    navigate('/');
    
    return { success: true };
  };

  const handleLogin = ({ username, password }) => {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(user => user.username === username && user.password === password);

    if (user) {
      setIsAuthenticated(true);
      localStorage.setItem('currentUser', JSON.stringify({ username }));
      navigate('/');
      return { success: true };
    }

    return { success: false, message: 'Usuario o contraseña incorrectos.' };
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('currentUser');
    navigate('/login');
  };

  return (
    <Routes>
      <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
      <Route path="/signup" element={<SignupPage onSignup={handleSignup} />} />
      <Route
        path="/*"
        element={
          <ProtectedRoute isAuthenticated={isAuthenticated}>
            <MainLayout handleLogout={handleLogout} />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default App;
