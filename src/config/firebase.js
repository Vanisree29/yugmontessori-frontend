// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDZgQY72wCqdXOyvJtYWD9LY_3J3u8CL7Y",
  authDomain: "realgo-42856.firebaseapp.com",
  projectId: "realgo-42856",
  storageBucket: "realgo-42856.firebasestorage.app",
  messagingSenderId: "782360877302",
  appId: "1:782360877302:web:99c9e6dc8d2a54c010f4d7",
  measurementId: "G-QTRGLR7BJT",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
