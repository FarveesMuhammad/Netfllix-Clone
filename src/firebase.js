
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDt2oUED_-jWcmaR_dKNzQtmi2oWuKVyJI",
  authDomain: "netflix-clone-c0d21.firebaseapp.com",
  projectId: "netflix-clone-c0d21",
  storageBucket: "netflix-clone-c0d21.firebasestorage.app",
  messagingSenderId: "427379455479",
  appId: "1:427379455479:web:dd3d1fd8f6e121d6f96af2"
};


const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);