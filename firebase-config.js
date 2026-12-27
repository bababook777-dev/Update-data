import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCF0hWxQgJkK1zYMhq4VSIFe_Abj8K6b7Y",
  authDomain: "data-user-update.firebaseapp.com",
  projectId: "data-user-update",
  storageBucket: "data-user-update.firebasestorage.app",
  messagingSenderId: "68625224102",
  appId: "1:68625224102:web:f80533c02dab33e95fbf67",
  measurementId: "G-DJ3SEM2W6B"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
