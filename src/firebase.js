// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDvTnzzF-4TssnljB1u02yWipQXLcoa5wo",
  authDomain: "fir-react-75d39.firebaseapp.com",
  projectId: "fir-react-75d39",
  storageBucket: "fir-react-75d39.firebasestorage.app",
  messagingSenderId: "670355815846",
  appId: "1:670355815846:web:dd797464db32fb3c686367"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics= getAnalytics(app)
const db = getFirestore();
export { db,analytics,app };
export default app;