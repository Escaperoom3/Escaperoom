import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyBNM8wdR9pblVqQIrFYnEmu0a3JclOvNpI",
  authDomain: "escaperoom-7410f.firebaseapp.com",
  databaseURL: "https://escaperoom-7410f-default-rtdb.firebaseio.com",
  projectId: "escaperoom-7410f",
  storageBucket: "escaperoom-7410f.firebasestorage.app",
  messagingSenderId: "645601199594",
  appId: "1:645601199594:web:b07058ee840fcb5e011e93"
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);