var tbody = document.querySelector("tbody");

var isAsc = true;

function Person(id, name, city, salary, image) {
    this.Id = id;
    this.Name = name;
    this.City = city;
    this.Salary = salary;
    this.PersonalImage = image;
}

var persons = JSON.parse(localStorage.getItem("persons")) || [
    new Person(1, "Ziad", "Cairo", 4000, "2.jpg"),
    new Person(2, "Nour", "Alex", 5000, "1.jpg"),
    new Person(3, "bebo", "Tanta", 6000, "3.jpg")
];

savePersons();

function savePersons() {
    localStorage.setItem("persons", JSON.stringify(persons));
}

function addCell(tr, value) {
    var td = document.createElement("td");
    td.innerText = value;
    tr.appendChild(td);
}

function render() {
    tbody.innerHTML = "";

    for (var i = 0; i < persons.length; i++) {
        var p = persons[i];

        var tr = document.createElement("tr");

        addCell(tr, p.Id);
        addCell(tr, p.Name);
        addCell(tr, p.City);
        addCell(tr, p.Salary);

        var imgTd = document.createElement("td");
        var img = document.createElement("img");
        img.src = p.PersonalImage;
        img.width = 40;
        imgTd.appendChild(img);
        tr.appendChild(imgTd);

        var actionTd = document.createElement("td");

        var updateBtn = document.createElement("button");
        updateBtn.innerText = "Update";
        updateBtn.dataset.i = i;

        var deleteBtn = document.createElement("button");
        deleteBtn.innerText = "Delete";
        deleteBtn.dataset.i = i;

        actionTd.appendChild(updateBtn);
        actionTd.appendChild(deleteBtn);

        tr.appendChild(actionTd);

        tbody.appendChild(tr);
    }
}

tbody.addEventListener("click", function (e) {
    var i = e.target.dataset.i;

    if (e.target.innerText === "Delete") {
        persons.splice(i, 1);
        savePersons();
        render();
    }

    if (e.target.innerText === "Update") {
        location.href = "update.html?i=" + i;
    }
});

var headers = document.querySelectorAll("th[data-key]");

headers.forEach(function (h) {
    h.addEventListener("click", function () {
        var key = h.dataset.key;

        persons.sort(function (a, b) {
            var result;

            if (key === "Salary" || key === "Id")
                result = a[key] - b[key];
            else
                result = a[key].localeCompare(b[key]);

            return isAsc ? result : -result;
        });

        isAsc = !isAsc;

        savePersons();
        render();
    });
});

render();

document.getElementById("savedbtn").addEventListener("click", function () {
    window.location.href = "storage.html";
});
document.getElementById("addbtn").addEventListener("click", function () {
    window.location.href = "add.html";
});