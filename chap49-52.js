
// q1
function showData(event) {
event.preventDefault();

    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;

    document.getElementById("output").innerText =
        "Name: " + name + " | Email: " + email;
}

// q2
function detail() {
    document.getElementById("more").style.display = "inline";
}

// q3 by using chatgpt///

var editRow = null;

function addStudent() {
    var name = document.getElementById("sname").value;
    var cls = document.getElementById("sclass").value;

    var table = document.getElementById("table");

    if (editRow == null) {
        var row = table.insertRow();
        row.insertCell(0).innerText = name;
        row.insertCell(1).innerText = cls;
        row.insertCell(2).innerHTML =
            '<button onclick="editRowData(this)">Edit</button> ' +
            '<button onclick="deleteRow(this)">Delete</button>';
    } else {
        editRow.cells[0].innerText = name;
        editRow.cells[1].innerText = cls;
        editRow = null;
    }
}

function deleteRow(btn) {
    btn.parentNode.parentNode.remove();
}

function editRowData(btn) {
    editRow = btn.parentNode.parentNode;

    document.getElementById("sname").value = editRow.cells[0].innerText;
    document.getElementById("sclass").value = editRow.cells[1].innerText;
}
