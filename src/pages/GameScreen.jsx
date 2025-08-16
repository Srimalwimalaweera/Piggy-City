import React from 'react';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase';
import './GameScreen.css';

function GameScreen() {
  
  const handleLogout = async () => {
    try {
      await signOut(auth);
      // onAuthStateChanged listener එක ඉතුරු ටික බලාගනියි
      console.log("User logged out successfully!");
    } catch (error) {
      console.error("Logout Error", error);
    }
  };

  return (
    <div className="game-screen-container">
      <h1>Welcome to Piggy City!</h1>
      <p>This is your main game view.</p>
      
      <button onClick={handleLogout} className="logout-button">
        Logout
      </button>
    </div>
  );
}

export default GameScreen;