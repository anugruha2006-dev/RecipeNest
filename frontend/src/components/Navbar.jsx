
import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
    ChefHat,
    Search,
    Heart,
    User,
    LogOut,
    ShieldCheck
} from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
    const navigate = useNavigate();

    const [user, setUser] = useState(() => {
        return JSON.parse(localStorage.getItem('user') || 'null');
    });

    useEffect(() => {
        const handleStorageChange = () => {
            setUser(JSON.parse(localStorage.getItem('user') || 'null'));
        };

        window.addEventListener('storage', handleStorageChange);

        return () => {
            window.removeEventListener('storage', handleStorageChange);
        };
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
        navigate('/login');
    };

    return (
        <nav className="navbar">

            <NavLink to="/" className="navbar-logo">
                <ChefHat size={30} />
                <span>RecipeNest</span>
            </NavLink>

            <div className="navbar-links">

                <NavLink to="/">Home</NavLink>

                <NavLink to="/explore">
                    <Search size={16} />
                    Explore
                </NavLink>

                <NavLink to="/favourites">
                    <Heart size={16} />
                    Favourites
                </NavLink>

                <NavLink to="/add-recipe">
                    Add Recipe
                </NavLink>

                {user && (
                    <NavLink to="/profile">
                        <User size={16} />
                        Profile
                    </NavLink>
                )}

                {user?.role === 'admin' && (
                    <NavLink to="/admin">
                        <ShieldCheck size={16} />
                        Admin Dashboard
                    </NavLink>
                )}

            </div>

            <div className="navbar-auth">

                {user ? (
                    <button
                        className="navbar-login-btn"
                        onClick={handleLogout}
                    >
                        <LogOut size={16} />
                        Logout
                    </button>
                ) : (
                    <NavLink
                        to="/login"
                        className="navbar-login-btn"
                    >
                        Login
                    </NavLink>
                )}

            </div>

        </nav>
    );
};

export default Navbar;
