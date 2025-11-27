// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCC8m4tGnEerU2uw8ksW2yPR36RsWMSfVE",
  authDomain: "nestjsproject-e6674.firebaseapp.com",
  projectId: "nestjsproject-e6674",
  storageBucket: "nestjsproject-e6674.firebasestorage.app",
  messagingSenderId: "1006695718550",
  appId: "1:1006695718550:web:2bf2f74190a0ccec7eecb7",
  measurementId: "G-X10BEZSDEK"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export { auth, googleProvider };
export default app;