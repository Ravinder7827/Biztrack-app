// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
//import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCaU39ujq4JsI-eluo1oss_HQpGUs-ALXc",
  authDomain: "cloudlet-app-a4277.firebaseapp.com",
  projectId: "cloudlet-app-a4277",
  storageBucket: "cloudlet-app-a4277.firebasestorage.app",
  messagingSenderId: "828844205000",
  appId: "1:828844205000:web:d1926253e3b43162a4d6fd",
  measurementId: "G-6S7Q1M40ZV"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
//const analytics = getAnalytics(app);
export const db = getFirestore(app);
import { getAuth } from "firebase/auth";
export const auth = getAuth(app);
// ❌ Forgot to export
