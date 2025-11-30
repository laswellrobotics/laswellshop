import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getDatabase } from 'firebase/database';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import { getAnalytics } from 'firebase/analytics';

// Firebase configuration for Laswell Robotics Store
// Project: laswell-robotics-store1
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyA2yEXtkmXPBDcfJQWMZrgyfNW6kGYeslI",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "laswell-robotics-store1.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "laswell-robotics-store1",
  databaseURL: import.meta.env.VITE_FIREBASE_DATABASE_URL || "https://laswell-robotics-store1-default-rtdb.asia-southeast1.firebasedatabase.app",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "laswell-robotics-store1.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "793751183838",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:793751183838:web:889b386624b2eb67b5fd4f",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-T219K7LQTT",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const database = getDatabase(app); // Realtime Database
export const firestore = getFirestore(app); // Firestore
export const storage = getStorage(app); // Storage for images
export const analytics = getAnalytics(app); // Analytics

export default app;
