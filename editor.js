 
 import { db, auth } from "./firebase.config.js";
import { collection,doc, addDoc,getDoc,updateDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
let currentUser = null;
const urlParams = new URLSearchParams(window.location.search);
const editId = urlParams.get('edit'); 
onAuthStateChanged(auth,async (user) => {
    if (user) {
        currentUser = user;

        if (editId) {
            const docRef = doc(db, "resumes", editId);
            const snap = await getDoc(docRef);
            if (snap.exists()) {
                const data = snap.data();
                // Inputs mein data bharna
                nameInp.value = data.name || "";
                emailInp.value = data.email || "";
                phoneInp.value = data.phone || "";
                expInp.value = data.experience || "";
                skillsInp.value = data.skills || "";
                addInp.value = data.address || "";
                eduInp.value = data.education || "";
                
                updatePreview(); // Preview update karna na bhoolein
                document.getElementById('save-db').innerText = "Update Resume";
            }
        }
    } else {
        window.location.replace("index.html");
    }
});
     const nameInp = document.getElementById('name-input');
const emailInp = document.getElementById('email-input');
const phoneInp = document.getElementById('phone-input');
const expInp = document.getElementById('exp-input');
const skillsInp = document.getElementById('skills-input');
const addInp =document.getElementById('add-input')
const eduInp= document.getElementById('edu-input')
////////////////////////
const pName = document.getElementById('p-name');
const pEmail = document.getElementById('p-email');
const pPhone = document.getElementById('p-phone');
const pExp = document.getElementById('p-exp');
const pSkills = document.getElementById('p-skills');
const pAdd = document.getElementById('p-add');
const pEdu = document.getElementById('p-edu')
// preview logic-
const updatePreview = () => {
    pName.innerText = nameInp.value || "YOUR NAME";
    pEmail.innerText = emailInp.value || "email@example.com";
    pPhone.innerText = phoneInp.value || "0300-1234567";
    pExp.innerText = expInp.value || "Your work history will appear here...";
    pSkills.innerText = skillsInp.value || "Your skills will appear here...";
    pAdd.innerText=addInp.value||"your address will appear here"
    pEdu.innerText=addInp.value||"college/uni name"
};
[nameInp, emailInp, phoneInp, expInp, skillsInp,addInp].forEach(input => {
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
    const addValue =document.getElementById('add-input').value.trim();
    const eduValue=document.getElementById('edu-input').value.trim();


    if (nameValue === "") {
        alert("write your name!"); 
        return;
    }

    const resumeData = {
        userId: user.uid,
        name: nameValue,
        email: emailValue,
        phone: phoneValue,
        experience: expValue,
        skills: skillsValue,
        address: addValue,    
        education: eduValue,
        createdAt: new Date() 
    };

    try {
        console.log("Saving data...", resumeData);
        await addDoc(collection(db, "resumes"), resumeData);
        alert("Resume saved successfully!");
        
        // Redirect to dashboard
        window.location.assign("dashbord.html");
    } catch (error) {
        console.error("Error saving:", error);
        alert("Error: " + error.message);
    }
});