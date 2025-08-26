// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  "projectId": "mediresults",
  "appId": "1:802075279902:web:9bdec7bbbebb45e36da40f",
  "storageBucket": "mediresults.firebasestorage.app",
  "apiKey": "AIzaSyCoQNnUKm8ddL3jCRJEVseTwD3kBE37ZDo",
  "authDomain": "mediresults.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "802075279902"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);
const storage = getStorage(app);
const auth = getAuth(app);

export { app, db, storage, auth };