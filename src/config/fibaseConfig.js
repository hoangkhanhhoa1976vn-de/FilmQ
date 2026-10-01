import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAuth, GoogleAuthProvider } from 'firebase/auth';

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAo1XtDWAgbo-m4ZDVBBeqb4Jsri0G69GI",
  authDomain: "filmq-a39ad.firebaseapp.com",
  projectId: "filmq-a39ad",
  storageBucket: "filmq-a39ad.firebasestorage.app",
  messagingSenderId: "1018944548615",
  appId: "1:1018944548615:web:35ab32e2259af7ffef1fa2",
  measurementId: "G-8D188VEECR"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Firebase services
export const db = getFirestore(app);
export const storage = getStorage(app);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();