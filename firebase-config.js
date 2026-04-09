// firebase-config.js - Connecting KrishiAI to the Google Cloud
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js';
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js';
import { getFirestore, doc, setDoc, getDoc, onSnapshot } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js';

// ⚠️ REPLACE THIS CONFIG WITH YOUR OWN FROM FIREBASE CONSOLE
const firebaseConfig = {
    apiKey: "AIzaSyBAUJHql_BGbtYZZhVEqGlwI9bLlPr-63w",
    authDomain: "farmit-dbf40.firebaseapp.com",
    projectId: "farmit-dbf40",
    storageBucket: "farmit-dbf40.firebasestorage.app",
    messagingSenderId: "136492891802",
    appId: "1:136492891802:web:c34f3d2981d945f6cc6923"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// Export to window so your existing script.js / data-service.js can use it
window.krishiCloud = {
    auth,
    db,
    
    // Auth Helpers
    login: (email, pass) => signInWithEmailAndPassword(auth, email, pass),
    signup: (email, pass) => createUserWithEmailAndPassword(auth, email, pass),
    logout: () => signOut(auth),
    
    // Data Helpers
    saveUserData: async (uid, data) => {
        const userRef = doc(db, 'users', uid);
        await setDoc(userRef, data, { merge: true });
        console.log("Cloud: Data synced successfully.");
    },
    
    getUserData: async (uid) => {
        const userRef = doc(db, 'users', uid);
        const snap = await getDoc(userRef);
        return snap.exists() ? snap.data() : null;
    },
    
    listenToUserData: (uid, callback) => {
        return onSnapshot(doc(db, 'users', uid), (doc) => {
            if (doc.exists()) callback(doc.data());
        });
    }
};

// Listen for Login/Logout
onAuthStateChanged(auth, (user) => {
    if (user) {
        console.log("KrishiAI Cloud: User Logged In", user.uid);
        window.dispatchEvent(new CustomEvent('cloudAuthChanged', { detail: { loggedIn: true, user } }));
    } else {
        console.log("KrishiAI Cloud: No user logged in.");
        window.dispatchEvent(new CustomEvent('cloudAuthChanged', { detail: { loggedIn: false } }));
    }
});
