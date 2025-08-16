import React, { useState } from 'react';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup
} from "firebase/auth";
import { auth } from '../firebase';
import './LoginScreen.css';

function LoginScreen() {
  // --- State Variables (වෙනසක් නෑ) ---
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // --- Functions ---
  const handleAuth = async (e) => {
    // ... (මේ function එකේ වෙනසක් නෑ)
    e.preventDefault();
    setIsLoading(true);
    setError('');
    if (!isLoginMode) {
      // Registration Logic
      if (password !== confirmPassword) {
        setError("Passwords do not match!");
        setIsLoading(false);
        return;
      }
      if (password.length < 6) {
        setError("Password should be at least 6 characters long.");
        setIsLoading(false);
        return;
      }
      try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        console.log("User created successfully!", userCredential.user);
      } catch (err) {
        if (err.code === 'auth/email-already-in-use') {
          setError('This email address is already in use.');
        } else {
          setError('Failed to create an account. Please try again.');
        }
        console.error("Registration Error:", err);
      }
    } else {
      // Login Logic
      try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        console.log("User logged in successfully!", userCredential.user);
      } catch (err) {
        console.error("Login Error:", err.code);
        setError("Invalid email or password. Please try again.");
      }
    }
    setIsLoading(false);
  };

  // --- Google Sign-In Function (මෙන්න අලුත් function එක) ---
  const handleGoogleSignIn = async () => {
    const provider = new GoogleAuthProvider();
    setIsLoading(true);
    setError('');
    try {
      const result = await signInWithPopup(auth, provider);
      console.log("Google Sign-In Successful!", result.user);
    } catch (err) {
      console.error("Google Sign-In Error", err);
      setError("Failed to sign in with Google. Please try again.");
    }
    setIsLoading(false);
  };

  const toggleMode = () => {
    // ... (මේ function එකේ වෙනසක් නෑ)
    setIsLoginMode(prevMode => !prevMode);
    setError('');
    setPassword('');
    setConfirmPassword('');
    setEmail('');
  };

  // --- JSX (HTML Structure) ---
  return (
    <div className="login-screen">
      <form className="login-container" onSubmit={handleAuth}>
        <h1 className="game-title">Piggy City</h1>
        {error && <p className="error-message">{error}</p>}
        {/* ... (input fields වල වෙනසක් නෑ) ... */}
        <div className="input-group">
          <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div className="input-group">
          <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>
        {!isLoginMode && (
          <div className="input-group">
            <input type="password" placeholder="Confirm Password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required />
          </div>
        )}
        <div className="button-group">
          <button className="login-button" type="submit" disabled={isLoading}>
            {isLoading ? 'Processing...' : (isLoginMode ? 'Login' : 'Register')}
          </button>
          
          {/* මෙන්න වෙනස් කරපු Google Button එක */}
          <button 
            type="button" 
            className="google-button" 
            onClick={handleGoogleSignIn}
            disabled={isLoading}
          >
            Sign in with Google
          </button>
        </div>
        <p className="register-link" onClick={toggleMode}>
          {isLoginMode ? (<>Don't have an account? <span>Register Now</span></>) : (<>Already have an account? <span>Login</span></>)}
        </p>
      </form>
    </div>
  );
}

export default LoginScreen;