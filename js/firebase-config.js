// Firebase Configuration
const firebaseConfig = {
    apiKey: "AIzaSyBoCM71sBjCBm5gOEWMp3b8F5OW5fyaLYM",
    authDomain: "ieeetemsreva-e015f.firebaseapp.com",
    projectId: "ieeetemsreva-e015f",
    storageBucket: "ieeetemsreva-e015f.firebasestorage.app",
    messagingSenderId: "741480791530",
    appId: "1:741480791530:web:c5b214563f2051aebfc693"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

// Make available globally
window.db = db;