// Parte 1:

const form = document.getElementById("userForm");
const listBtn = document.getElementById("listBtn");
const userList = document.getElementById("usersList");

let users = [];

let editIndex = null;

// Parte 2:

function addUser(name, age, course) {
    users.push({name, age, course});
}

function displayUsers() {
    userList.innerHTML = "";
    users.forEach((user, index) => {
        if (editIndex === index) { 
            userList.innerHTML += `
                <div>
                    <input id="editName" value="${user.name}">
                    <input id="editAge" value="${user.age}">
                    <input id="editCourse" value="${user.course}">
                    <button onclick="saveEdit(${index})">Salvar</button>
                    <button onclick="cancelEdit()">Cancelar</button> 
                </div>
            `;
        } else {
            userList.innerHTML += `
                <div>
                    <h3><strong>${user.name}</strong></h3>
                    <p> Idade: ${user.age}</p>
                    <p> Curso: ${user.course}</p>
                    <button onclick="editUser(${index})">Editar</button>
                    <button onclick="deleteEdit(${index})">Deletar</button>
                <div>
            `;
        }
    })
}

// Parte 3:

function editUser(index){
    editIndex = index;
    displayUsers();
}

function saveEdit(index){
    const name = document.getElementById(`editName`).value
    const age = document.getElementById(`editAge`).value
    const course = document.getElementById(`editCourse`).value

    users[index] = {name, age, course};

    editIndex = null;
    displayUsers();
}

function cancelEdit() {
    editIndex = null;
    displayUsers();
}

function deleteEdit(index) {
    users.splice(index, 1);
    editIndex = null;
    displayUsers();
}

// Parte 4:

function toggleUsersList() {
    userList.classList.toggle("hidden");
    if (!userList.classList.contains("hidden")) {
        displayUsers();
    }
}

// Parte 5:

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const age = document.getElementById("age").value;
    const course = document.getElementById("course").value;

    addUser(name, age, course);

    form.reset();
    
    if (!userList.classList.contains("hidden")) {
        displayUsers();
    }
})

// Parte 6:

listBtn.addEventListener("click", toggleUsersList);

displayUsers();