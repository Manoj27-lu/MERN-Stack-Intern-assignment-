import React, { useContext, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, AuthContext } from './context/AuthContext';
import Navbar from './components/layout/Navbar';
import Dashboard from './pages/Dashboard';
import EventPage from './pages/EventPage';
import MyEventsPage from './pages/MyEventsPage';
import ProfilePage from './pages/ProfilePage';
import Login from './components/auth/Login';
import Register from './components/auth/Register';
import EventForm from './components/events/EventForm';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

const ProtectedRoute = ({ children }) => {
    const { isAuthenticated, loading } = useContext(AuthContext);

    if (loading) {
        return <div className="text-center mt-5">Loading...</div>;
    }

    return isAuthenticated ? children : <Navigate to="/login" />;
};

const PublicRoute = ({ children }) => {
    const { isAuthenticated, loading } = useContext(AuthContext);

    if (loading) {
        return <div className="text-center mt-5">Loading...</div>;
    }

    return !isAuthenticated ? children : <Navigate to="/dashboard" />;
};

function App() {
    const { loadUser } = useContext(AuthContext);

    useEffect(() => {
        loadUser();
    }, []);

    return (
        <Router>
            <div className="App">
                <Navbar />
                <div className="container mt-4">
                    <Routes>
                        <Route path="/" element={<Navigate to="/dashboard" />} />
                        <Route path="/dashboard" element={
                            <ProtectedRoute>
                                <Dashboard />
                            </ProtectedRoute>
                        } />
                        <Route path="/events/:id" element={
                            <ProtectedRoute>
                                <EventPage />
                            </ProtectedRoute>
                        } />
                        <Route path="/events/:id/edit" element={
                            <ProtectedRoute>
                                <EventPage />
                            </ProtectedRoute>
                        } />
                        <Route path="/events/new" element={
                            <ProtectedRoute>
                                <EventForm />
                            </ProtectedRoute>
                        } />
                        <Route path="/my-events" element={
                            <ProtectedRoute>
                                <MyEventsPage />
                            </ProtectedRoute>
                        } />
                        <Route path="/profile" element={
                            <ProtectedRoute>
                                <ProfilePage />
                            </ProtectedRoute>
                        } />
                        <Route path="/login" element={
                            <PublicRoute>
                                <Login />
                            </PublicRoute>
                        } />
                        <Route path="/register" element={
                            <PublicRoute>
                                <Register />
                            </PublicRoute>
                        } />
                    </Routes>
                </div>
            </div>
        </Router>
    );
}

function AppWithAuth() {
    return (
        <AuthProvider>
            <App />
        </AuthProvider>
    );
}

export default AppWithAuth;
