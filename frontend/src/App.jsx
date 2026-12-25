
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import AdminRoute from './components/AdminRoute';

import RoleSelection from './pages/RoleSelection';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminLogin from './pages/AdminLogin';
import Explore from './pages/Explore';
import RecipeDetails from './pages/RecipeDetails';
import Favourites from './pages/Favourites';
import AddRecipe from './pages/AddRecipe';
import Profile from './pages/Profile';
import AdminDashboard from './pages/AdminDashboard';

function App() {
    return (
        <BrowserRouter>
            <Routes>

                {/* Welcome Page */}
                <Route path="/" element={<RoleSelection />} />

                {/* User Login and Registration */}
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* Separate Admin Login */}
                <Route path="/admin-login" element={<AdminLogin />} />

                {/* User Home Page */}
                <Route
                    path="/home"
                    element={
                        <>
                            <Navbar />
                            <Home />
                        </>
                    }
                />

                {/* Explore Recipes */}
                <Route
                    path="/explore"
                    element={
                        <>
                            <Navbar />
                            <Explore />
                        </>
                    }
                />

                {/* Recipe Details */}
                <Route
                    path="/recipe/:id"
                    element={
                        <>
                            <Navbar />
                            <RecipeDetails />
                        </>
                    }
                />

                {/* Favourites */}
                <Route
                    path="/favourites"
                    element={
                        <>
                            <Navbar />
                            <Favourites />
                        </>
                    }
                />

                {/* Add Recipe */}
                <Route
                    path="/add-recipe"
                    element={
                        <>
                            <Navbar />
                            <AddRecipe />
                        </>
                    }
                />

                {/* User Profile */}
                <Route
                    path="/profile"
                    element={
                        <>
                            <Navbar />
                            <Profile />
                        </>
                    }
                />

                {/* Protected Admin Dashboard */}
                <Route
                    path="/admin"
                    element={
                        <AdminRoute>
                            <AdminDashboard />
                        </AdminRoute>
                    }
                />

                {/* Page Not Found */}
                <Route
                    path="*"
                    element={
                        <div style={{ textAlign: 'center', padding: '80px' }}>
                            <h1>404 - Page Not Found</h1>
                        </div>
                    }
                />

            </Routes>
        </BrowserRouter>
    );
}

export default App;
