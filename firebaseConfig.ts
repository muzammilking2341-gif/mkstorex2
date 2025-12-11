// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// 🛑 --- CRITICAL: FIX FOR OFFLINE MODE --- 🛑
// The "Offline Mode Active" or "Timeout" error means the app can't connect to Firebase.
// This is almost always due to a configuration issue in YOUR Firebase project.
//
// --- TROUBLESHOOTING CHECKLIST ---
//
// 1. ✅ HAVE YOU CREATED THE FIRESTORE DATABASE?
//    - Go to your Firebase project -> Build -> Firestore Database.
//    - Click "Create database".
//    - Choose "Start in production mode" (recommended) or "test mode".
//    - Select a location and click "Enable".
//    - If you don't do this, the app will always time out!
//
// 2. ✅ ARE YOUR FIRESTORE SECURITY RULES CORRECT?
//    - Go to your Firestore Database -> Rules tab.
//    - For this demo to work, you need to allow reads.
//    - For testing, you can use these open rules (NOT for production apps):
//
//      rules_version = '2';
//      service cloud.firestore {
//        match /databases/{database}/documents {
//          match /{document=**} {
//            allow read, write: if true;
//          }
//        }
//      }
//
// 3. ✅ ARE THE CREDENTIALS BELOW CORRECT?
//    - Double-check that you've copied the config correctly from your Firebase project settings.
//
const firebaseConfig = {
  apiKey: "AIzaSyByxx8XHH6ASxOEWOXWQrEmr8zz82j8g5E",
  authDomain: "mk-storex-546d5.firebaseapp.com",
  projectId: "mk-storex-546d5",
  storageBucket: "mk-storex-546d5.appspot.com",
  messagingSenderId: "505893217760",
  appId: "1:505893217760:web:3254782625084a8267b785",
  measurementId: "G-QV1RRN2NWN"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Services
export const auth = getAuth(app);
export const db = getFirestore(app); 
export const storage = getStorage(app);

export default app;