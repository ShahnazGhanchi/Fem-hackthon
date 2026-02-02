
import { db, auth } from "./firebase.config.js";

import { 
    collection, 
    query, 
    where, 
    getDocs,
    doc, 
    deleteDoc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { 
    onAuthStateChanged, 
    signOut 
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

const resumesList = document.getElementById('resumes-container');
const logoutBtn = document.getElementById('logout-btn');

onAuthStateChanged(auth, async (user) => {
    if (user) {
        console.log("User verified:", user.uid);
        fetchResumes(user.uid);
    } else {
        
        window.location.replace("index.html");
    }
});

// 2. Fetch Resumes Function
async function fetchResumes(uid) {
    try {
        const q = query(collection(db, "resumes"), where("userId", "==", uid));
        const querySnapshot = await getDocs(q);
        
        const resumesList = document.getElementById('resumes-container');
        resumesList.innerHTML = ""; 

        if (querySnapshot.empty) {
            resumesList.innerHTML = `
                <div class='text-center mt-5 w-100'>
                    <i class="bi bi-file-earmark-plus display-1 text-light"></i>
                    <h5 class='text-muted mt-3'>Koi resume nahi mila. Naya banayein!</h5>
                </div>`;
            return;
        }

        querySnapshot.forEach((doc) => {
            const data = doc.data();
            const dateStr = data.createdAt 
                ? new Date(data.createdAt.seconds * 1000).toLocaleDateString('en-GB') 
                : "N/A";

            resumesList.innerHTML += `
                <div class="col-md-6 col-lg-4 mb-4" id="card-${doc.id}">
                    <div class="card resume-card shadow-sm border-0">
                        <div class="card-body p-4">
                            <div class="d-flex align-items-center mb-3">
                                <div class="avatar-circle me-3">
                                    ${(data.name || 'U').charAt(0).toUpperCase()}
                                </div>
                                <div>
                                    <h5 class="card-title fw-bold mb-0">${data.name || 'Untitled'}</h5>
                                    <small class="text-muted text-uppercase" style="font-size: 10px;">ID: ${doc.id.substring(0, 8)}</small>
                                </div>
                            </div>
                            
                            <p class="card-text mb-1 text-secondary">
                                <i class="bi bi-envelope me-2 text-primary"></i>${data.email || 'No email'}
                            </p>
                            <p class="card-text mb-3 text-truncate text-secondary">
                                <i class="bi bi-briefcase me-2 text-primary"></i>${data.address || 'address'}
                            </p>
                             <p class="card-text mb-3 text-truncate text-secondary">
                                <i class="bi bi-briefcase me-2 text-primary"></i>${data.education|| 'Fresher'}
                            </p>
                             <p class="card-text mb-3 text-truncate text-secondary">
                                <i class="bi bi-briefcase me-2 text-primary"></i>${data.experience || 'Fresher'}
                            </p>
                             <p class="card-text mb-3 text-truncate text-secondary">
                                <i class="bi bi-briefcase me-2 text-primary"></i>${data.skills|| 'Fresher'}
                            </p>
                            
                            <div class="d-flex justify-content-between align-items-center mt-4">
                                <span class="badge rounded-pill bg-light text-dark border">${dateStr}</span>
                                <div class="btn-group">
                                    <button class="btn btn-sm btn-primary flex-grow-1" onclick="viewResumeDetails('${doc.id}')">
                        <i class="bi bi-eye me-1"></i> View Detail
                    </button>
                    <button class="btn btn-sm btn-warning" onclick="editResume('${doc.id}')">
                     <i class="bi bi-pencil"></i>
                </button>
                                    <button class="btn btn-sm btn-outline-primary rounded-end" onclick="deleteResume('${doc.id}')">
                                        <i class="bi bi-trash"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>`;
        });
    } catch (error) {
        console.error("Error fetching resumes:", error);
        document.getElementById('resumes-container').innerHTML = `<div class='alert alert-danger'>
        Data load karne mein masla hua.</div>`;
    }
}

window.deleteResume = async (id) => {
 const confirmDelete = confirm(" R U Sure?");
    
    if (confirmDelete) {
        try {
            console.log("Deleting resume with ID:", id);
            
            
            const docRef = doc(db, "resumes", id);
            await deleteDoc(docRef);
            
            
            const cardElement = document.getElementById(`card-${id}`);
            if (cardElement) {
                cardElement.remove();
            }

            alert("Resume delete !");

            
            if (document.getElementById('resumes-container').children.length === 0) {
                location.reload();
            }

        } catch (error) {
            console.error("Delete karne mein error aaya:", error);
            alert("Ghalti: " + error.message);
        }
    }
};
window.viewResumeDetails = (id) => {
    
    window.location.href = `detail.html?id=${id}`;
};
window.editResume = (id) => {
    window.location.href = `editor.html?edit=${id}`; 
};
if (logoutBtn) {
    logoutBtn.addEventListener('click', async () => {
        try {
            await signOut(auth);
            window.location.replace("index.html");
        } catch (error) {
            console.error("Logout failed:", error);
        }
    });
}