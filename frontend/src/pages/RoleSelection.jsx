
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChefHat, UserRound, ShieldCheck } from 'lucide-react';
import './RoleSelection.css';

const RoleSelection = () => {
    const navigate = useNavigate();

    return (
        <div className="role-page">
            <div className="role-header">
                <ChefHat size={48} />
                <h1>RecipeNest</h1>
                <p>Your personal smart recipe finder</p>
            </div>

            <div className="role-container">
                <div className="role-card">
                    <UserRound size={45} />
                    <h2>User</h2>
                    <p>Discover recipes, save favourites and share your cooking ideas.</p>
                    <button onClick={() => navigate('/login')}>
                        Continue as User
                    </button>
                </div>

                <div className="role-card admin-role-card">
                    <ShieldCheck size={45} />
                    <h2>Admin</h2>
                    <p>Private access to manage users and recipes.</p>
                    <button onClick={() => navigate('/admin-login')}>
                        Admin Login
                    </button>
                </div>
            </div>
        </div>
    );
};

export default RoleSelection;
