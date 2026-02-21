var searchInput = document.getElementById("searchInput");
var sortSelect = document.getElementById("sortSelect");
var tbody = document.querySelector("tbody");
var addbutton = document.getElementById("addButton");
var clearbutton = document.getElementById("clearButton");

var currentKey;
var isAsc = true;
var counter = 1;

function Employee(name, position, office, age, startDate) {
    this.Id = counter++;
    this.Name = name;
    this.Position = position;
    this.Office = office;
    this.Age = age;
    this.StartDate = startDate;
}

function Add(name, position, office, age, startDate) {
    return new Employee(name, position, office, age, startDate);
}

var defaultEmployees = [
    Add("Ziad Hany", "Full Stack Developer", "Egypt", 22, "1/1/2027"),
    Add("Ziad Elsayed", "Backend Developer", "Australia", 22, "1/1/2020"),
    Add("Nour Mohammed", "Backend Developer", "USA", 24, "3/15/2026"),
    Add("Sara Ali", "Frontend Developer", "Australia", 28, "7/30/2025"),
    Add("Ahmed Ahmed", "Data Scientist", "UAE", 30, "11/12/2024"),
    Add("Omar Hany", "Project Manager", "Syria", 35, "5/22/2023"),
    Add("Mona Ali", "UX Designer", "Qatar", 27, "9/18/2022"),
    Add("Salma Hany", "DevOps Engineer", "KSA", 32, "2/14/2021"),
    Add("Bebo", "QA Engineer", "UAE", 29, "6/5/2020")
];

function getEmployees() {
    var data = localStorage.getItem("employees");
    return data ? JSON.parse(data) : defaultEmployees;
}

function saveEmployees() {
    localStorage.setItem("employees", JSON.stringify(Employees));
}

var Employees = getEmployees();
var filteredEmployees = Employees.slice();


searchInput.addEventListener("input", function (e) {
    applySearch(e.target.value.toLowerCase());
});

sortSelect.addEventListener("change", function (e) {
    sortEmployees(e.target.value, true);
});

var headers = document.querySelectorAll("th");

for (var i = 0; i < headers.length; i++) {
    headers[i].addEventListener("click", function (e) {
        var key = e.target.getAttribute("data-key");

        if (currentKey === key) {
            isAsc = !isAsc;
        } else {
            currentKey = key;
            isAsc = true;
        }

        sortEmployees(key, isAsc);
    });
}

function applySearch(value) {

    if (value === "") {
        filteredEmployees = Employees.slice();
    } else {
        filteredEmployees = Employees.filter(function (e) {
            return (
                e.Name.toLowerCase().indexOf(value) !== -1
                ||
                e.Position.toLowerCase().indexOf(value) !== -1
                ||
                e.Office.toLowerCase().indexOf(value) !== -1
                ||
                e.Age.toString().indexOf(value) !== -1
                ||
                e.StartDate.indexOf(value) !== -1
            );
        });
    }

    showEmployees(filteredEmployees);
}

function sortEmployees(key, asc) {

    filteredEmployees.sort(function (a, b) {

        var result = 0;

        if (key === "Age" || key === "Id") {
            result = a[key] - b[key];
        }
        else if (key === "StartDate") {
            result = new Date(a[key]) - new Date(b[key]);
        }
        else {
            result = String(a[key]).localeCompare(String(b[key]));
        }

        return asc ? result : -result;
    });

    showEmployees(filteredEmployees);
}

function showEmployees(data) {

    tbody.innerHTML = "";

    for (var i = 0; i < data.length; i++) {

        var tr = document.createElement("tr");
        var emp = data[i];

        for (var key in emp) {
            addCell(tr, emp[key]);
        }

        tbody.appendChild(tr);
    }
}

function addCell(tr, text) {
    var td = document.createElement("td");
    td.innerText = text;
    tr.appendChild(td);
}

function clearAllData() {
    localStorage.removeItem("employees");
    Employees = defaultEmployees.slice();
    filteredEmployees = Employees.slice();
    saveEmployees();
    showEmployees(filteredEmployees);
}

clearbutton.addEventListener("click", clearAllData);

addbutton.addEventListener("click", function () {
    window.location.href = "addForm.html";
});



showEmployees(filteredEmployees);

saveEmployees();