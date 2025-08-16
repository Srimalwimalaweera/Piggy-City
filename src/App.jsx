import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebase';

import LoginScreen from './pages/LoginScreen.jsx';
import GameScreen from './pages/GameScreen.jsx';

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true); // User log වෙලාද කියලා check වෙනකන් loading state එකක්

  // මේ useEffect එක app එක load වෙද්දී එක පාරක් විතරක් run වෙනවා
  useEffect(() => {
    // onAuthStateChanged කියන්නේ Firebase listener එකක්. 
    // Login, Logout වගේ userගේ state එක වෙනස් වෙන හැම වෙලාවකම මේක auto run වෙනවා.
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        // User කෙනෙක් log වෙලා ඉන්නවා නම්, user object එක state එකට දානවා
        setCurrentUser(user);
      } else {
        // User කෙනෙක් log වෙලා නැත්නම්, state එක null කරනවා
        setCurrentUser(null);
      }
      setLoading(false); // Check කරලා ඉවරයි, loading නැති කරනවා
    });

    // Component එක unmount වෙද්දී (close වෙද්දී) listener එක අයින් කරනවා
    return () => {
      unsubscribe();
    };
  }, []); // [] නිසා මේක එක පාරයි run වෙන්නේ

  // Firebase එකෙන් check කරලා ඉවර වෙනකන් loading... කියලා පෙන්නනවා
  if (loading) {
    return <div>Loading...</div>; // අපි පස්සේ මේකට ලස්සන loading animation එකක් දාමු
  }

  return (
    <Routes>
      <Route 
        path="/" 
        element={
          currentUser ? <GameScreen /> : <Navigate to="/login" />
        } 
      />
      <Route 
        path="/login" 
        element={
          !currentUser ? <LoginScreen /> : <Navigate to="/" />
        } 
      />
    </Routes>
  );
}

export default App;