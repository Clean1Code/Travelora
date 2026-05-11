// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyASHZ-mDeAXpiZlvV_rjHsndK_N3aFcjUo",
  authDomain: "travelora-c392c.firebaseapp.com",
  projectId: "travelora-c392c",
  storageBucket: "travelora-c392c.firebasestorage.app",
  messagingSenderId: "440783067456",
  appId: "1:440783067456:web:646b933102d88e844002a5",
  measurementId: "G-CWHTBE3D63"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
// const analytics = getAnalytics(app);