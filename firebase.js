// Import Firebase /
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC_3s41_-asfJN-0N98FtvcV3lfx7C2CBc",
  authDomain: "jaykuns-lounge-37c35.firebaseapp.com",
  projectId: "jaykuns-lounge-37c35",
  storageBucket: "jaykuns-lounge-37c35.firebasestorage.app",
  messagingSenderId: "132511737186",
  appId: "1:132511737186:web:6498179b5a6a5d453fb83b",
  measurementId: "G-GN9S6EDPR2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Connect Firestore
const db = getFirestore(app);

// Connect Authentication
const auth = getAuth(app);

// Make them available to other JavaScript files
export { app, db, auth };
