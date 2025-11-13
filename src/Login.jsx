import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';
import loginImage from '../src/assets/des.jpg'; // Background image
import logo from '../src/assets/logo.png'; // Add your logo

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email === 'admin@gmail.com' && password === 'password123') {
      navigate('/dashboard');
    } else {
      setError('Invalid email or password');
    }
  };

  return (
    <div className="login-wrapper-split">
      {/* Left side: Image with logo and text */}
      <div className="login-image-side">
        <img src={loginImage} alt="Login Visual" className="login-side-img" />
        <div className="overlay-content">
          <img src={logo} alt="Logo" className="overlay-logo" />
          <h1>Welcome to MediCab</h1>
          <p>Efficient & Real-time Ambulance Booking System</p>
        </div>
      </div>

      {/* Right side: Login Form */}
      <div className="login-form-side">
        <form className="login-form" onSubmit={handleSubmit}>
          <h2>Welcome</h2>
          {error && <div className="error-msg">{error}</div>}

          <div className="input-group">
            <label>Email</label>
            <input
              type="text"
              placeholder="Enter your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <div className="password-wrapper">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
              >
                <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} />
              </button>
            </div>
          </div>

          <button type="submit" className="login-btn">Sign In</button>
        </form>
      </div>
    </div>
  );
};

export default Login;
