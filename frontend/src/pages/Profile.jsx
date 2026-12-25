
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { User, Mail, Phone, Save, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './Profile.css';

function Profile() {
    const navigate = useNavigate();

    const [profile, setProfile] = useState({
        name: '',
        email: '',
        phone: ''
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const token = localStorage.getItem('token');

                if (!token) {
                    navigate('/login');
                    return;
                }

                const response = await axios.get(
                    'http://localhost:5000/api/users/profile',
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                const user = response.data.user;

                setProfile({
                    name: user.name || '',
                    email: user.email || '',
                    phone: user.phone || ''
                });

            } catch (error) {
                alert('Unable to load profile.');
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, [navigate]);

    const handleChange = (e) => {
        setProfile({
            ...profile,
            [e.target.name]: e.target.value
        });
    };

    const handleUpdate = async (e) => {
        e.preventDefault();

        try {
            setSaving(true);

            const token = localStorage.getItem('token');

            const response = await axios.put(
                'http://localhost:5000/api/users/profile',
                profile,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            if (response.data.user) {
                localStorage.setItem(
                    'user',
                    JSON.stringify(response.data.user)
                );
            }

            alert('Profile updated successfully!');

        } catch (error) {
            alert(
                error.response?.data?.message ||
                'Unable to update profile.'
            );
        } finally {
            setSaving(false);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        alert('Logged out successfully!');
        navigate('/login');
    };

    if (loading) {
        return <h2 className="profile-message">Loading profile...</h2>;
    }

    return (
        <div className="profile-page">

            <div className="profile-container">

                <div className="profile-heading">
                    <User size={45} />
                    <h1>My Profile</h1>
                    <p>Manage your RecipeNest account.</p>
                </div>

                <form onSubmit={handleUpdate}>

                    <label>Full Name</label>
                    <div className="profile-input">
                        <User size={19} />
                        <input
                            type="text"
                            name="name"
                            value={profile.name}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <label>Email Address</label>
                    <div className="profile-input">
                        <Mail size={19} />
                        <input
                            type="email"
                            name="email"
                            value={profile.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <label>Phone Number</label>
                    <div className="profile-input">
                        <Phone size={19} />
                        <input
                            type="tel"
                            name="phone"
                            value={profile.phone}
                            onChange={handleChange}
                        />
                    </div>

                    <button
                        type="submit"
                        className="profile-save-btn"
                        disabled={saving}
                    >
                        <Save size={18} />
                        {saving ? 'Saving...' : 'Save Changes'}
                    </button>

                </form>

                <button
                    className="profile-logout-btn"
                    onClick={handleLogout}
                >
                    <LogOut size={18} />
                    Logout
                </button>

            </div>
        </div>
    );
}

export default Profile;
