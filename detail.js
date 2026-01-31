import { db } from "./firebase.config.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const urlParams = new URLSearchParams(window.location.search);
const resumeId = urlParams.get('id');
const container = document.getElementById('resume-print-area');

async function loadFullDetail() {
    const docRef = doc(db, "resumes", resumeId);
    const snap = await getDoc(docRef);

    if (snap.exists()) {
        const data = snap.data();
        
        container.innerHTML = `
            <div class="card border-0 bg-light mb-5 p-4 shadow-sm">
                <div class="row align-items-center">
                    <div class="col-md-2 text-center">
                        <div class="avatar-circle mx-auto" style="width: 80px; height: 80px; font-size: 2rem;">
                            ${data.name.charAt(0).toUpperCase()}
                        </div>
                    </div>
                    <div class="col-md-10 mt-3 mt-md-0">
                        <h1 class="fw-bold mb-1">${data.name}</h1>
                        <p class="text-muted mb-0"><i class="bi bi-envelope"></i> ${data.email} | <i class="bi bi-telephone"></i> ${data.phone || 'N/A'}</p>
                    </div>
                </div>
            </div>

            <div class="px-3">
                <div class="mb-5">
                    <h4 class="text-primary fw-bold border-bottom pb-2">EXPERIENCE</h4>
                    <p class="mt-3" style="white-space: pre-wrap; line-height: 1.8;">${data.experience}</p>
                </div>

                <div class="mb-5">
                    <h4 class="text-primary fw-bold border-bottom pb-2">SKILLS</h4>
                    <div class="d-flex flex-wrap gap-2 mt-3">
                        ${data.skills.split(',').map(s => `<span class="badge bg-dark p-2 px-3">${s.trim()}</span>`).join('')}
                    </div>
                </div>
            </div>
        `;
    }
}
loadFullDetail();