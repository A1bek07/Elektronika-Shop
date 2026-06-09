import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
const firebaseConfig = {
  apiKey: "AIzaSyARNeIjS7H1jT7xboDXpQuKBck6aSpEyxo",
  authDomain: "aibek-store.firebaseapp.com",
  projectId: "aibek-store",
  storageBucket: "aibek-store.firebasestorage.app",
  messagingSenderId: "989494124547",
  appId: "1:989494124547:web:fd23759710bc0010a2ae36",
  measurementId: "G-EYFFVFJ5P1",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
