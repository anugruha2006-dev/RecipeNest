
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import {
    ChefHat,
    LayoutDashboard,
    Users,
    BookOpen,
    LogOut,
    Trash2,
    ShieldCheck,
    Menu,
    X
} from 'lucide-react';

import './AdminDashboard.css';

const AdminDashboard = () => {
    const navigate = useNavigate();

    const [users, setUsers] = useState([]);
    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeSection, setActiveSection] = useState('dashboard');
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const token = localStorage.getItem('token');

    // Fetch users and recipes
    const fetchAdminData = async () => {
        try {
            const config = {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            };

            const [usersResponse, recipesResponse] = await Promise.all([
                axios.get('http://localhost:5000/api/admin/users', config),
                axios.get('http://localhost:5000/api/admin/recipes', config)
            ]);

            setUsers(usersResponse.data.users || []);
            setRecipes(recipesResponse.data.recipes || []);

        } catch (error) {
            console.error('Admin Dashboard Error:', error);

            alert(
                error.response?.data?.message ||
                'Unable to load dashboard data.'
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (!token) {
            navigate('/admin-login');
            return;
        }

        fetchAdminData();
    }, []);

    // Sidebar navigation
    const showSection = (section) => {
        setActiveSection(section);
        setSidebarOpen(false);

        if (section === 'dashboard') {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        } else {
            document.getElementById(section)?.scrollIntoView({
                behavior: 'smooth'
            });
        }
    };

    // Delete user
    const deleteUser = async (userId) => {
        const selectedUser = users.find(
            user => user._id === userId
        );

        if (selectedUser?.role === 'admin') {
            alert('Administrator accounts cannot be deleted.');
            return;
        }

        if (!window.confirm('Are you sure you want to delete this user?')) {
            return;
        }

        try {
            await axios.delete(
                `http://localhost:5000/api/admin/users/${userId}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setUsers(prevUsers =>
                prevUsers.filter(user => user._id !== userId)
            );

            alert('User deleted successfully!');

        } catch (error) {
            console.error('Delete User Error:', error);

            alert(
                error.response?.data?.message ||
                'Unable to delete user.'
            );
        }
    };

    // Delete recipe
    const deleteRecipe = async (recipeId) => {
        if (!window.confirm('Are you sure you want to delete this recipe?')) {
            return;
        }

        try {
            await axios.delete(
                `http://localhost:5000/api/admin/recipes/${recipeId}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setRecipes(prevRecipes =>
                prevRecipes.filter(recipe => recipe._id !== recipeId)
            );

            alert('Recipe deleted successfully!');

        } catch (error) {
            console.error('Delete Recipe Error:', error);

            alert(
                error.response?.data?.message ||
                'Unable to delete recipe.'
            );
        }
    };

    // Admin logout
    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');

        navigate('/', { replace: true });
    };

    if (loading) {
        return (
            <div className="admin-loading">
                <ChefHat size={40} />
                <h2>Loading RecipeNest Admin...</h2>
            </div>
        );
    }

    return (
        <div className="admin-layout">

            {sidebarOpen && (
                <div
                    className="admin-sidebar-overlay"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside className={`admin-sidebar ${sidebarOpen ? 'sidebar-open' : ''}`}>

                <div className="admin-brand">
                    <ChefHat size={32} />
                    <span>RecipeNest</span>

                    <button
                        className="admin-close-sidebar"
                        onClick={() => setSidebarOpen(false)}
                    >
                        <X size={22} />
                    </button>
                </div>

                <div className="admin-sidebar-label">
                    ADMIN MENU
                </div>

                <button
                    className={`admin-nav-item ${activeSection === 'dashboard' ? 'active' : ''}`}
                    onClick={() => showSection('dashboard')}
                >
                    <LayoutDashboard size={19} />
                    Dashboard
                </button>

                <button
                    className={`admin-nav-item ${activeSection === 'users' ? 'active' : ''}`}
                    onClick={() => showSection('users')}
                >
                    <Users size={19} />
                    Manage Users
                </button>

                <button
                    className={`admin-nav-item ${activeSection === 'recipes' ? 'active' : ''}`}
                    onClick={() => showSection('recipes')}
                >
                    <BookOpen size={19} />
                    Manage Recipes
                </button>

                <div className="admin-sidebar-bottom">

                    <div className="admin-profile">
                        <ShieldCheck size={28} />

                        <div>
                            <strong>Administrator</strong>
                            <span>Owner Access</span>
                        </div>
                    </div>

                    <button
                        className="admin-logout-btn"
                        onClick={handleLogout}
                    >
                        <LogOut size={18} />
                        Logout
                    </button>

                </div>
            </aside>

            {/* Main Content */}
            <main className="admin-main">

                {/* Topbar */}
                <header className="admin-topbar">

                    <button
                        className="admin-menu-btn"
                        onClick={() => setSidebarOpen(true)}
                    >
                        <Menu size={24} />
                    </button>

                    <div>
                        <h2>Admin Dashboard</h2>
                        <p>Welcome back! Manage your RecipeNest platform.</p>
                    </div>

                    <div className="admin-topbar-badge">
                        <ShieldCheck size={18} />
                        Admin
                    </div>

                </header>

                {/* Dashboard Overview */}
                <section
                    id="dashboard"
                    className="admin-content-section"
                >

                    <div className="admin-welcome">
                        <div>
                            <h1>Dashboard Overview</h1>
                            <p>
                                Here's what's happening with RecipeNest.
                            </p>
                        </div>

                        <ChefHat size={55} />
                    </div>

                    {/* Statistics */}
                    <div className="admin-stats">

                        <div className="admin-stat-card">
                            <div className="admin-stat-icon users-icon">
                                <Users size={25} />
                            </div>

                            <p>Total Users</p>
                            <h2>{users.length}</h2>
                            <span>Registered accounts</span>
                        </div>

                        <div className="admin-stat-card">
                            <div className="admin-stat-icon recipes-icon">
                                <BookOpen size={25} />
                            </div>

                            <p>Total Recipes</p>
                            <h2>{recipes.length}</h2>
                            <span>Available recipes</span>
                        </div>

                        <div className="admin-stat-card">
                            <div className="admin-stat-icon admin-icon">
                                <ShieldCheck size={25} />
                            </div>

                            <p>Administrators</p>

                            <h2>
                                {users.filter(
                                    user => user.role === 'admin'
                                ).length}
                            </h2>

                            <span>Admin accounts</span>
                        </div>

                    </div>

                    {/* Quick Overview */}
                    <div className="admin-overview-card">

                        <h2>Quick Overview</h2>

                        <p>
                            Your RecipeNest platform currently has{' '}
                            <strong>{users.length}</strong> registered users
                            and <strong>{recipes.length}</strong> recipes.
                        </p>

                        <div className="admin-quick-buttons">

                            <button onClick={() => showSection('users')}>
                                <Users size={17} />
                                View Users
                            </button>

                            <button onClick={() => showSection('recipes')}>
                                <BookOpen size={17} />
                                View Recipes
                            </button>

                        </div>
                    </div>

                </section>

                {/* Manage Users */}
                <section
                    id="users"
                    className="admin-content-section"
                >

                    <div className="admin-section-heading">
                        <div>
                            <h2>Manage Users</h2>
                            <p>View and manage registered accounts.</p>
                        </div>

                        <span>{users.length} Users</span>
                    </div>

                    <div className="admin-table-wrapper">

                        <table className="admin-table">

                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Role</th>
                                    <th>Action</th>
                                </tr>
                            </thead>

                            <tbody>

                                {users.map(user => (
                                    <tr key={user._id}>

                                        <td>{user.name}</td>
                                        <td>{user.email}</td>

                                        <td>
                                            <span className={`admin-role ${user.role}`}>
                                                {user.role}
                                            </span>
                                        </td>

                                        <td>
                                            {user.role !== 'admin' ? (
                                                <button
                                                    className="admin-delete-btn"
                                                    onClick={() => deleteUser(user._id)}
                                                >
                                                    <Trash2 size={15} />
                                                    Delete
                                                </button>
                                            ) : (
                                                <span className="admin-owner-label">
                                                    Protected
                                                </span>
                                            )}
                                        </td>

                                    </tr>
                                ))}

                                {users.length === 0 && (
                                    <tr>
                                        <td colSpan="4" className="admin-empty">
                                            No users found.
                                        </td>
                                    </tr>
                                )}

                            </tbody>

                        </table>

                    </div>

                </section>

                {/* Manage Recipes */}
                <section
                    id="recipes"
                    className="admin-content-section"
                >

                    <div className="admin-section-heading">
                        <div>
                            <h2>Manage Recipes</h2>
                            <p>View and manage all uploaded recipes.</p>
                        </div>

                        <span>{recipes.length} Recipes</span>
                    </div>

                    <div className="admin-table-wrapper">

                        <table className="admin-table">

                            <thead>
                                <tr>
                                    <th>Recipe</th>
                                    <th>Category</th>
                                    <th>Cooking Time</th>
                                    <th>Servings</th>
                                    <th>Action</th>
                                </tr>
                            </thead>

                            <tbody>

                                {recipes.map(recipe => (
                                    <tr key={recipe._id}>

                                        <td>{recipe.title}</td>
                                        <td>{recipe.category}</td>
                                        <td>{recipe.cookingTime} min</td>
                                        <td>{recipe.servings}</td>

                                        <td>
                                            <button
                                                className="admin-delete-btn"
                                                onClick={() => deleteRecipe(recipe._id)}
                                            >
                                                <Trash2 size={15} />
                                                Delete
                                            </button>
                                        </td>

                                    </tr>
                                ))}

                                {recipes.length === 0 && (
                                    <tr>
                                        <td colSpan="5" className="admin-empty">
                                            No recipes found.
                                        </td>
                                    </tr>
                                )}

                            </tbody>

                        </table>

                    </div>

                </section>

                <footer className="admin-footer">
                    RecipeNest Admin Panel | Manage your platform
                </footer>

            </main>

        </div>
    );
};

export default AdminDashboard;
