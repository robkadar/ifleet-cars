// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from 'firebase/auth';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBuhsUqdpPbC84Od8qOAkRQhXQ-tWQrNSY",
  authDomain: "icell-ifleet-react.firebaseapp.com",
  projectId: "icell-ifleet-react",
  storageBucket: "icell-ifleet-react.firebasestorage.app",
  messagingSenderId: "494979099083",
  appId: "1:494979099083:web:de7eba3029d50141cbae4e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);