
import { auth, db } from "./firebase.config.js";
import { 
    signInWithEmailAndPassword, 
    createUserWithEmailAndPassword, 
    onAuthStateChanged,
    signOut 
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

import { collection, addDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// Elements
const authForm = document.getElementById('auth-form');
const formTitle = document.getElementById('form-title');
const submitBtn = document.getElementById('submit-btn');
const nameField = document.getElementById('name-field');
const toggleContainer = document.querySelector('.text-center.mt-4'); 

let isLogin = true;

// 1. Toggle Login/Signup
toggleContainer.addEventListener('click', (e) => {
    if (e.target && e.target.id === 'toggle-link') {
        e.preventDefault();
        isLogin = !isLogin;

        if (isLogin) {
            formTitle.innerText = "Welcome Back";
            submitBtn.innerText = "Login";
            nameField.classList.add('d-none');
            toggleContainer.innerHTML = `<p id="toggle-text">Don't have an account? <a href="#" id="toggle-link" class="text-decoration-none fw-bold">Sign Up</a></p>`;
        } else {
            formTitle.innerText = "Create Account";
            submitBtn.innerText = "Sign Up";
            nameField.classList.remove('d-none');
            toggleContainer.innerHTML = `<p id="toggle-text">Already have an account? <a href="#" id="toggle-link" class="text-decoration-none fw-bold">Login</a></p>`;
        }
    }
});

// 2. Form Submission
authForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const email = document.getElementById('auth-email').value.trim();
    const password = document.getElementById('auth-password').value;
    const name = document.getElementById('auth-name').value.trim();

    try {
        if (isLogin) {
            await signInWithEmailAndPassword(auth, email, password);
            alert("Login Successful!");
        } else {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            // Firestore mein user ka naam save karna
            await addDoc(collection(db, "users"), {
                uId: userCredential.user.uId,
                fullName: name,
                email: email
            });
            alert("Signup Successful!");
        }
        window.location.replace("./dashbord.html");
    } catch (error) {
        alert("Error: " + error.message);
    }
});

// 3. Auth State (Redirect Loop Fix)
onAuthStateChanged(auth, (user) => {
    // Agar user logged in hai aur hum index page par hain, tabhi redirect karein
    if (user && window.location.pathname.includes("index.html")) {
        window.location.replace("./dashbord.html");
    }
});

// 4. Logout Logic (Safely handled)
const logoutBtn = document.getElementById('logout-btn');
if (logoutBtn) {
    logoutBtn.onclick = () => {
        signOut(auth).then(() => window.location.href = "index.html");
    };
}