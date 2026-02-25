import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBKfS6uH4iVW5GRJPLuWyBdA1H0tAT2omk",
  authDomain: "cloud-based-document.firebaseapp.com",
  projectId: "cloud-based-document",
  storageBucket: "cloud-based-document.firebasestorage.app",
  messagingSenderId: "259051175323",
  appId: "1:259051175323:web:594abe27592c9f64aaf53e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };
export default app;
