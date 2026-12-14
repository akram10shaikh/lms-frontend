import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import logo from './image/logo.png';
import SafeGoogleLogin from "../components/SafeGoogleLogin";
import { useAuth } from '../context/AuthContext';
import { getSafeErrorMessage } from '../api/authClient';
import './SignUp.css';

const SignupPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone_number: '',
    date_of_birth: '',
    password: '',
    confirm_password: '',
    role: 'student',
  });
  const navigate = useNavigate();
  const { loginWithGoogle } = useAuth();
  const [authError, setAuthError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = {
      full_name: formData.full_name.trim(),
      email: formData.email.trim(),
      phone_number: formData.phone_number.trim(),
      date_of_birth: formData.date_of_birth.trim(),
      password: formData.password.trim(),
      confirm_password: formData.confirm_password.trim(),
    };
    if (!trimmed.full_name || !trimmed.email || !trimmed.phone_number || !trimmed.date_of_birth || !trimmed.password || !trimmed.confirm_password) {
      setAuthError("Please fill in all fields.");
      return;
    }
    if (trimmed.password !== trimmed.confirm_password) {
      setAuthError("Passwords do not match.");
      return;
    }
    setAuthError("");
    navigate('/phone');
  };

  const handleGoogleLogin = async (credentialResponse) => {
    setAuthError('');
    try {
      await loginWithGoogle(credentialResponse?.credential);
      navigate('/phone');
    } catch (err) {
      setAuthError(getSafeErrorMessage(err, 'Google Sign-In failed. Please try again.'));
    }
  };

  return (
    <>
      <div className="signup-container">
        <div className="signup-box">
          {/* Form Section */}
          <div className="form-section">
                  <div className="logo-container">
                    <span className="logo-icon"><img src={logo} alt='logo'></img></span>
                    <h1>LearnPro</h1>
                  </div>
            <h3>
              Start your journey with a <span className="highlight">sign up</span> to learn.
            </h3>
            <form className="signup-form" onSubmit={handleSubmit}>
              {authError && (
                <div role="alert" style={{ color: '#b91c1c', background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 8, padding: '10px 12px', marginBottom: 12, fontSize: 14 }}>
                  {authError}
                </div>
              )}
              <div className="form-group">
                <div className="input-wrapper">
                  <label>Full Name</label>
                  <input
                    type="text"
                    name="full_name"
                    placeholder="Enter your full name"
                    onChange={handleChange}
                  />
                </div>
                <div className="input-wrapper">
                  <label>Email</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your Email"
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div className="form-group">
                <div className="input-wrapper">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    name="phone_number"
                    placeholder="Enter your phone number"
                    onChange={handleChange}
                  />
                </div>
                <div className="input-wrapper">
                  <label>Date of Birth</label>
                  <input
                    type="date"
                    name="date_of_birth"
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div className="form-group">
                <div className="password-wrapper">
                  <label>Password</label>
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Enter your password"
                    onChange={handleChange}
                  />
                  {showPassword ? (
                    <FaEyeSlash className="eye-icon" onClick={() => setShowPassword(false)} />
                  ) : (
                    <FaEye className="eye-icon" onClick={() => setShowPassword(true)} />
                  )}
                </div>
                <div className="password-wrapper">
                  <label>Confirm Password</label>
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirm_password"
                    placeholder="Confirm your password"
                    onChange={handleChange}
                  />
                  {showConfirmPassword ? (
                    <FaEyeSlash className="eye-icon" onClick={() => setShowConfirmPassword(false)} />
                  ) : (
                    <FaEye className="eye-icon" onClick={() => setShowConfirmPassword(true)} />
                  )}
                </div>
              </div>
              <button className="signup-btn" type="submit">Sign up to Learn</button>
              <div className="divider">Or continue with</div>
              <div className="google-btn">
                <SafeGoogleLogin
                  onSuccess={handleGoogleLogin}
                  onError={() => console.log("Login Failed")}
                  theme="filled_blue"
                  size="large"
                  text="continue_with"
                  shape="rectangular"
                />
              </div>
            </form>
            <p className="terms">
              By continuing, you agree to the <b>Terms of Service</b> and confirm you read our <b>Privacy Policy</b>.
            </p>
            <p className="login-text">
              Already on LearnPro? <Link to="/login"><b>Login</b></Link>
            </p>
          </div>
          {/* Image Section */}
          <div className="image-section">
            <div className="vertical-blue-bar"></div>
            <div className="image-card">
              <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="User 1" />
              <img src="https://randomuser.me/api/portraits/men/41.jpg" alt="User 2" />
              <img src="https://randomuser.me/api/portraits/men/36.jpg" alt="User 3" />
              <img src="https://randomuser.me/api/portraits/men/22.jpg" alt="User 4" />
              <img src={logo} alt="LearnPro Logo" className="center-logo" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SignupPage;
