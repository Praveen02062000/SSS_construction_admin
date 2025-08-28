import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyCmQCI24VFkNGOT2Bqc2Z2YmNZ7Q5TYwHk",
    authDomain: "civil-4c3c8.firebaseapp.com",
    projectId: "civil-4c3c8",
    storageBucket: "civil-4c3c8.appspot.com",
    messagingSenderId: "740262452911",
    appId: "1:740262452911:web:4807d1b5b7c11adb383e5a",
    measurementId: "G-0G1BG8ZJFH"
};


export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);



