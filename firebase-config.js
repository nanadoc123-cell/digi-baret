import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyAuzxK-HUOcTrBnQNYByPnTH5IjShxFljI",
  authDomain: "digi-baret.firebaseapp.com",
  databaseURL: "https://digi-baret-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "digi-baret",
  storageBucket: "digi-baret.firebasestorage.app",
  messagingSenderId: "256489347567",
  appId: "1:256489347567:web:e7d701594f8ec3c9053e1a"
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);