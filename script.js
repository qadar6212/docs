// Users + Admin
let users = [
    { username: "admin", password: "1234", isAdmin: true }
];

// Current logged user
let currentUser = null;

// Elements
const loginForm = document.getElementById("loginForm");
const loginMessage = document.getElementById("loginMessage");
const loginDiv = document.getElementById("loginDiv");

const adminPanel = document.getElementById("adminPanel");
const adminName = document.getElementById("adminName");
const addUserForm = document.getElementById("addUserForm");
const usersList = document.getElementById("usersList");

const uploadSection = document.getElementById("uploadSection");
const uploadForm = document.getElementById("uploadForm");
const fileInput = document.getElementById("fileInput");
const filesList = document.getElementById("filesList");

// --- Persistent Files with LocalStorage ---
let uploadedFiles = JSON.parse(localStorage.getItem('uploadedFiles')) || [];
displayFiles();

// --- Login ---
loginForm.addEventListener("submit", e => {
    e.preventDefault();
    const u = document.getElementById("user").value;
    const p = document.getElementById("pass").value;

    const user = users.find(x => x.username === u && x.password === p);
    if(user){
        currentUser = user;
        loginDiv.style.display = "none";
        uploadSection.style.display = "block";
        if(user.isAdmin){
            adminPanel.style.display = "block";
            adminName.textContent = user.username;
            refreshUsersList();
        }
        loginMessage.textContent = "";
    } else {
        loginMessage.textContent = "Username ama password qalad!";
        loginMessage.style.color = "red";
    }
});

// --- Admin: Add User ---
addUserForm.addEventListener("submit", e => {
    e.preventDefault();
    const newU = document.getElementById("newUser").value;
    const newP = document.getElementById("newPass").value;
    const isAdmin = document.getElementById("isAdmin").checked;

    if(users.find(x => x.username === newU)){
        alert("User already exists!");
        return;
    }

    users.push({ username: newU, password: newP, isAdmin });
    refreshUsersList();
    addUserForm.reset();
});

// --- Refresh Users List ---
function refreshUsersList(){
    usersList.innerHTML = "";
    users.forEach(u => {
        const li = document.createElement("li");
        li.textContent = u.username + (u.isAdmin ? " (Admin)" : "");
        if(u.username !== currentUser.username){
            const btn = document.createElement("button");
            btn.textContent = "Delete";
            btn.style.marginLeft = "10px";
            btn.addEventListener("click", () => {
                users = users.filter(x => x.username !== u.username);
                refreshUsersList();
            });
            li.appendChild(btn);
        }
        usersList.appendChild(li);
    });
}

// --- Upload File ---
uploadForm.addEventListener("submit", e => {
    e.preventDefault();
    const file = fileInput.files[0];
    if(!file) return;

    uploadedFiles.push({ name: file.name, uploader: currentUser.username });
    localStorage.setItem('uploadedFiles', JSON.stringify(uploadedFiles));
    displayFiles();
    uploadForm.reset();
});

function displayFiles(){
    filesList.innerHTML = "";
    uploadedFiles.forEach(f => {
        const p = document.createElement("p");
        p.textContent = f.name + " (uploaded by: " + f.uploader + ")";
        filesList.appendChild(p);
    });
}
const file = fileInput.files[0];
const reader = new FileReader();
reader.onload = function(e){
    uploadedFiles.push({ 
        name: file.name, 
        uploader: currentUser.username, 
        content: e.target.result  // Base64 content
    });
    localStorage.setItem('uploadedFiles', JSON.stringify(uploadedFiles));
    displayFiles();
};
reader.readAsDataURL(file);
uploadedFiles.forEach(f => {
    const p = document.createElement("p");
    const link = document.createElement("a");
    link.href = f.content;
    link.target = "_blank";
    link.textContent = f.name + " (uploaded by: " + f.uploader + ")";
    p.appendChild(link);
    filesList.appendChild(p);
});
