import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// Optionally import the services that you want to use
// import {...} from "firebase/auth";
// import {...} from "firebase/database";

// import {...} from "firebase/functions";
// import {...} from "firebase/storage";

// Initialize Firebase
const firebaseConfig = {
  apiKey: "AIzaSyDj1qlzANYaEmH8D8rS-tL-ry-k6Kgp2FI",
  authDomain: "react-native-dhamma.firebaseapp.com",
  projectId: "react-native-dhamma",
  storageBucket: "react-native-dhamma.appspot.com",
  messagingSenderId: "33265365217",
  appId: "1:33265365217:web:eb3eb66ba770669eae47a0",
  measurementId: "G-5F4BGKYM6K",
};

export const FIREBASE_APP = initializeApp(firebaseConfig);
export const FIRESTORE_DB = getFirestore(FIREBASE_APP);
