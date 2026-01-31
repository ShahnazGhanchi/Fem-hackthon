 import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, GoogleAuthProvider } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-analytics.js";

  
  
  const firebaseConfig = {
    apiKey: "AIzaSyAXn87NdPSb0q4gbgFV8RqXpddWMgQF_fw",
    authDomain: "fem-hackthon.firebaseapp.com",
    projectId: "fem-hackthon",
    storageBucket: "fem-hackthon.firebasestorage.app",
    messagingSenderId: "815865485409",
    appId: "1:815865485409:web:5322ba0348b0c55234f220",
    measurementId: "G-PB78YTBLW8"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Initialize Services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();
