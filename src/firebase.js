// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// මෙතනට ඔයා copy කරගත්තු firebaseConfig object එක paste කරන්න
const firebaseConfig = {
  apiKey: "AIzaSyA6IKcekDnvNY5zWoTrh_9TyuKUZmz_HbQ",
  authDomain: "piggy-city-d953a.firebaseapp.com",
  projectId: "piggy-city-d953a",
  storageBucket: "piggy-city-d953a.firebasestorage.app",
  messagingSenderId: "712623986209",
  appId: "1:712623986209:web:09a66e4593ef77d3523560"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export a reference to the auth service
export const auth = getAuth(app);