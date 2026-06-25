// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDvfLMWYbwcbC48IRG8LPqywyttC8VqU18",
  authDomain: "task-manager-ca31d.firebaseapp.com",
  projectId: "task-manager-ca31d",
  storageBucket: "task-manager-ca31d.firebasestorage.app",
  messagingSenderId: "964832235604",
  appId: "1:964832235604:web:cd3e208db88dd0cd025dc1",
  measurementId: "G-M06TWL2J9Z"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const analytics = getAnalytics(app);

export { db };