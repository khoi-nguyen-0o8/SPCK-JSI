import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getAuth, GoogleAuthProvider } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyAwOE_HcUkYki2ZY7BAaZQkrxTlL94-Ag0",
  authDomain: "nguyen-e5402.firebaseapp.com",
  projectId: "nguyen-e5402",
  storageBucket: "nguyen-e5402.firebasestorage.app",
  messagingSenderId: "140116211980",
  appId: "1:140116211980:web:25c54cd3dfe03395beb129"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const provider = new GoogleAuthProvider();
export const storage = getStorage(app);