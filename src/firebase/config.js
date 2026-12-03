import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

//⚠️Esto no deberia compartirse en un proyecto real
//📚En este proyecto educativo, por simplicidad para todos, lo utilizamos asi
//👉A futuro lo reemplazarían por variables de entorno y archivo .env😉

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBkJlV4WwwIz428vnwfDie5RRMRXJ6rPnU",
  authDomain: "tpreact-39546.firebaseapp.com",
  projectId: "tpreact-39546",
  storageBucket: "tpreact-39546.firebasestorage.app",
  messagingSenderId: "513081344912",
  appId: "1:513081344912:web:82c9b2601a60f1b58ea915",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

//para el login
const auth = getAuth(app);

export { db, auth };
