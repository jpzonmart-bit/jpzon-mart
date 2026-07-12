js
jpzon-mart
│
├── index.html
├── style.css
├── script.js
└── js
    └── firebase.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyDA65JPbNtTeTSAtADkJcjVzqL_fbJf0mo",
  authDomain: "jpzon-mart.firebaseapp.com",
  projectId: "jpzon-mart",
  storageBucket: "jpzon-mart.firebasestorage.app",
  messagingSenderId: "1077443643324",
  appId: "1:1077443643324:web:ff03e13369576f6aed8db9"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const email = document.getElementById("email");
const password = document.getElementById("password");
const message = document.getElementById("message");

document.getElementById("registerBtn").addEventListener("click", async () => {
  try {
    await createUserWithEmailAndPassword(auth, email.value, password.value);
    message.textContent = "✅ Account Created Successfully";
  } catch (error) {
    message.textContent = error.message;
  }
});

document.getElementById("loginBtn").addEventListener("click", async () => {
  try {
    await signInWithEmailAndPassword(auth, email.value, password.value);
    message.textContent = "✅ Login Successful";
    window.location.href = "../index.html";
  } catch (error) {
    message.textContent = error.message;
  }
});