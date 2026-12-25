
import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import './AdminLogin.css';

const AdminLogin = () => {
    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);

            const response = await axios.post(
                'http://localhost:5000/api/auth/login',
                { email, password }
            );

            const { token, user } = response.data;

            if (!token || !user) {
                alert('Invalid login response from server.');
                return;
            }

            if (user.role !== 'admin') {
                alert('Access denied! This account is not an administrator.');
                return;
            }

            localStorage.setItem('token', token);
            localStorage.setItem('user', JSON.stringify(user));

            navigate('/admin', { replace: true });

        } catch (error) {
            console.error('Admin Login Error:', error);
            alert(
                error.response?.data?.message ||
                'Login failed. Please check your email and password.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="admin-login-page">
            <div className="admin-login-container">

                <div className="admin-login-icon">
                    <ShieldCheck size={55} />
                </div>

                <h1>Admin Login</h1>

                <p className="admin-login-subtitle">
                    Private RecipeNest administrator access
                </p>

                <form
                    className="admin-login-form"
                    onSubmit={handleLogin}
                >
                    <label>Email Address</label>

                    <input
                        type="email"
                        placeholder="Enter admin email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <label>Password</label>

                    <input
                        type="password"
                        placeholder="Enter admin password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    <button
                        type="submit"
                        className="admin-login-button"
                        disabled={loading}
                    >
                        {loading ? 'Checking...' : 'Login as Admin'}
                    </button>
                </form>

                <button
                    className="admin-back-button"
                    onClick={() => navigate('/')}
                >
                    ← Back to Welcome Page
                </button>

            </div>
        </div>
    );
};

export default AdminLogin;
