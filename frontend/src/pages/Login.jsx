
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ChefHat, Eye, EyeOff, Mail, Lock } from 'lucide-react';
import './Login.css';

function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);

            const response = await axios.post(
                'http://localhost:5000/api/auth/login',
                {
                    email,
                    password
                }
            );

            // Save login token
            localStorage.setItem('token', response.data.token);

            // Save user details
            localStorage.setItem(
                'user',
                JSON.stringify(response.data.user)
            );

            alert('Login successful! Welcome to RecipeNest.');

            navigate('/home');

        } catch (error) {
            alert(
                error.response?.data?.message ||
                'Login failed. Please check your details.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">
            <div className="login-card">

                <div className="login-logo">
                    <ChefHat size={42} />
                    <h2>RecipeNest</h2>
                </div>

                <h1>Welcome Back!</h1>
                <p>Login to discover delicious recipes.</p>

                <form onSubmit={handleLogin}>

                    <label>Email Address</label>
                    <div className="login-input">
                        <Mail size={20} />
                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <label>Password</label>
                    <div className="login-input">
                        <Lock size={20} />
                        <input
                            type={showPassword ? 'text' : 'password'}
                            placeholder="Enter your password"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            required
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                        >
                            {showPassword ? <EyeOff /> : <Eye />}
                        </button>
                    </div>

                    <button
                        type="submit"
                        className="login-submit"
                        disabled={loading}
                    >
                        {loading ? 'Logging in...' : 'Login'}
                    </button>

                </form>

                <p className="register-text">
                    Don't have an account?
                    <Link to="/register"> Register here</Link>
                </p>

            </div>
        </div>
    );
}

export default Login;
