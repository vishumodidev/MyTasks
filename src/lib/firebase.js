// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA_mKrDMfrH9aQvDREWS-C5UxsU_GyWGMo",
  authDomain: "mytask-4f6b9.firebaseapp.com",
  projectId: "mytask-4f6b9",
  storageBucket: "mytask-4f6b9.firebasestorage.app",
  messagingSenderId: "871683504697",
  appId: "1:871683504697:web:b575fd8cc5d98801042be8",
  measurementId: "G-2V2ZF5BYX8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);

export { app, db, analytics };
