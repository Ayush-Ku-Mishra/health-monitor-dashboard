import { initializeApp } from "firebase/app";
import { getDatabase, ref, onValue } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyDHquIby8sVf1-fcMUt8GmE4olwexJ0Ds0",
  authDomain: "patient-monitoring-syste-4563f.firebaseapp.com",
  databaseURL: "https://patient-monitoring-syste-4563f-default-rtdb.firebaseio.com",
  projectId: "patient-monitoring-syste-4563f",
  storageBucket: "patient-monitoring-syste-4563f.firebasestorage.app",
  messagingSenderId: "1067156817389",
  appId: "1:1067156817389:web:60364a7e75357cb701d3e4"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

export { db, ref, onValue };
