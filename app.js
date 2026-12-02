let employees = JSON.parse(localStorage.getItem("employees")) || [];
let editIndex = -1;
let form = document.getElementById("employeeForm");

function saveData() {
    localStorage.setItem("employees", JSON.stringify(employees));
}

function openForm() {
    form.reset();
    editIndex = -1;
    document.getElementById("formTitle").innerText = "Add New Employee";
    document.getElementById("employeeModal").style.display = "flex";
}

function closeForm() {
    document.getElementById("employeeModal").style.display = "none";
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    let employee = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value
    };

    if (editIndex == -1) {
        employees.push(employee);
        alert("Employee Added Successfully!");
    } else {
        employees[editIndex] = employee;
        alert("Employee Updated Successfully!");
    }

    saveData();
    displayEmployees();
    closeForm();
});

function displayEmployees() {
    let table = document.getElementById("employeeTable");
    table.innerHTML = "";

    for (let i = 0; i < employees.length; i++) {
        let employee = employees[i];

        let row = `
            <tr>
                <td>
                    <div class="employee-info">
                        <div class="employee-avatar">${employee.name.charAt(0).toUpperCase()}</div>
                        <span class="employee-name">${employee.name}</span>
                    </div>
                </td>
                <td>${employee.email}</td>
                <td>${employee.phone}</td>
                <td>
                    <button class="action-btn edit-btn" onclick="editEmployee(${i})">Edit</button>
                    <button class="action-btn delete-btn" onclick="deleteEmployee(${i})">Delete</button>
                </td>
            </tr>
        `;

        table.innerHTML += row;
    }

    if (employees.length == 0) {
        document.getElementById("emptyMessage").style.display = "block";
    } else {
        document.getElementById("emptyMessage").style.display = "none";
    }
}

function editEmployee(index) {
    editIndex = index;

    let employee = employees[index];

    document.getElementById("name").value = employee.name;
    document.getElementById("email").value = employee.email;
    document.getElementById("phone").value = employee.phone;

    document.getElementById("formTitle").innerText = "Edit Employee";
    document.getElementById("employeeModal").style.display = "flex";
}

function deleteEmployee(index) {
    if (confirm("Are you sure you want to delete this employee?")) {
        employees.splice(index, 1);
        saveData();
        displayEmployees();
    }
}

displayEmployees();
