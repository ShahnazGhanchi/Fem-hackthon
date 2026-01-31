 
 import { db, auth } from "./firebase.config.js";
import { collection, addDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
let currentUser = null;


onAuthStateChanged(auth, (user) => {
    if (user) {
        currentUser = user;
        console.log("User logged in:", user.uid);
    } else {
        console.log("No user logged in");
        
    }

});


        const nameInp = document.getElementById('name-input');
const emailInp = document.getElementById('email-input');
const phoneInp = document.getElementById('phone-input');
const expInp = document.getElementById('exp-input');
const skillsInp = document.getElementById('skills-input');
////////////////////////
const pName = document.getElementById('p-name');
const pEmail = document.getElementById('p-email');
const pPhone = document.getElementById('p-phone');
const pExp = document.getElementById('p-exp');
const pSkills = document.getElementById('p-skills');
// preview logic
const updatePreview = () => {
    pName.innerText = nameInp.value || "YOUR NAME";
    pEmail.innerText = emailInp.value || "email@example.com";
    pPhone.innerText = phoneInp.value || "0300-1234567";
    pExp.innerText = expInp.value || "Your work history will appear here...";
    pSkills.innerText = skillsInp.value || "Your skills will appear here...";
};
[nameInp, emailInp, phoneInp, expInp, skillsInp].forEach(input => {
    input.addEventListener('input', updatePreview);
});
document.getElementById('save-db').addEventListener('click', async (e) => {
    e.preventDefault();
    const user = auth.currentUser;
    if (!user) {
        alert("Please login first!");
        return;
    }

    
    const nameValue = document.getElementById('name-input').value.trim();
    const emailValue = document.getElementById('email-input').value.trim();
    const phoneValue = document.getElementById('phone-input').value.trim();
    const expValue = document.getElementById('exp-input').value.trim();
    const skillsValue = document.getElementById('skills-input').value.trim();

    
    if (nameValue === "") {
        alert("Bhai, Name likhna zaroori hai!");
        return;
    }

    const resumeData = {
        userId: user.uid,
        name: nameValue,
        email: emailValue,
        phone: phoneValue,
        experience: expValue,
        skills: skillsValue,
        createdAt: new Date() // Firebase automatically isay timestamp bana dega
    };

    try {
        console.log("Saving data...", resumeData);
        await addDoc(collection(db, "resumes"), resumeData);
        alert("Resume saved successfully!");
        
        // Redirect to dashboard
        window.location.assign("dashboard.html");
    } catch (error) {
        console.error("Error saving:", error);
        alert("Error: " + error.message);
    }
});