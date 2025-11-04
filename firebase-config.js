// Import Firebase modules
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js';
import { getDatabase } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js';

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCrzqxWdqVKQgIyWgzWfQFhmopWx_eIaCo",
  authDomain: "aplikasi-nilai-mahasiswa.firebaseapp.com",
  databaseURL: "https://aplikasi-nilai-mahasiswa-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "aplikasi-nilai-mahasiswa",
  storageBucket: "aplikasi-nilai-mahasiswa.firebasestorage.app",
  messagingSenderId: "725591870063",
  appId: "1:725591870063:web:9fc76d5614018f32849b9a",
  measurementId: "G-D48LC7PED6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

// Export database untuk digunakan di file lain
export { database };