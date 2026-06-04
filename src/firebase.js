import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBkW0s6vWM35_2oLa4105P77f9yRq9_JlA",
  authDomain: "calorie-tracker-d0cdd.firebaseapp.com",
  projectId: "calorie-tracker-d0cdd",
  storageBucket: "calorie-tracker-d0cdd.firebasestorage.app",
  messagingSenderId: "163854548363",
  appId: "1:163854548363:web:1d50d29cf50d50ff46c38e"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();