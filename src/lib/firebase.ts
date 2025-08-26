// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDQLpElv7e3uIWK_3bA2-A4zZumgjK1kCE",
  authDomain: "falano-5ff7c.firebaseapp.com",
  projectId: "falano-5ff7c",
  storageBucket: "falano-5ff7c.appspot.com",
  messagingSenderId: "104747321909",
  appId: "1:104747321909:web:cdaa84698068ec3c9ebf7c",
  measurementId: "G-N6P2Z5FGGE",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
