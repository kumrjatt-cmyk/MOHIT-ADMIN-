// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAk8Apj-puVtGbZoa03A7RZ3w-2H9fGSF0",
  authDomain: "mohit-3f56b.firebaseapp.com",
  databaseURL: "https://mohit-3f56b-default-rtdb.firebaseio.com",
  projectId: "mohit-3f56b",
  storageBucket: "mohit-3f56b.firebasestorage.app",
  messagingSenderId: "281909116571",
  appId: "1:281909116571:web:00064e62ff87c4912f903e",
  measurementId: "G-2V2V4NW53G"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };