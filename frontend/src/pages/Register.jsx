
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
    ChefHat, User, Mail, Phone, Lock, Eye, EyeOff
} from 'lucide-react';
import './Register.css';

function Register() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const handleRegister = (e) => {
        e.preventDefault();

        if (!name || !email || !phone || !password) {
            alert('Please fill all the fields!');
            return;
        }

        if (password.length < 8) {
            alert('Password must contain at least 8 characters.');
            return;
        }

        alert('Registration form submitted successfully!');
    };

    return (
        <div className="register-page">
            <div className="register-card">

                <div className="register-logo">
                    <ChefHat size={42} />
                    <h2>RecipeNest</h2>
                </div>

                <h1>Create Account</h1>
                <p>Join RecipeNest and discover delicious meals.</p>

                <form onSubmit={handleRegister}>

                    <label>Full Name</label>
                    <div className="register-input">
                        <User size={20} />
                        <input
                            type="text"
                            placeholder="Enter your full name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </div>

                    <label>Email Address</label>
                    <div className="register-input">
                        <Mail size={20} />
                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <label>Phone Number</label>
                    <div className="register-input">
                        <Phone size={20} />
                        <input
                            type="tel"
                            placeholder="Enter your phone number"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            required
                        />
                    </div>

                    <label>Password</label>
                    <div className="register-input">
                        <Lock size={20} />
                        <input
                            type={showPassword ? 'text' : 'password'}
                            placeholder="Create a password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            minLength={8}
                            required
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                        >
                            {showPassword ? <EyeOff /> : <Eye />}
                        </button>
                    </div>

                    <button type="submit" className="register-submit">
                        Create Account
                    </button>

                </form>

                <p className="login-text">
                    Already have an account?
                    <Link to="/login"> Login here</Link>
                </p>

            </div>
        </div>
    );
}

export default Register;
