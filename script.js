function addJob() {
let title = document.getElementById("jobTitle").value;
let company = document.getElementById("company").value;
let status = document.getElementById("status").value;

if(title === "" || company === "") {
    alert("Please fill all fields");
    return;
}

let li = document.createElement("li");
li.innerHTML = title + " - " + company + " (" + status + ")";

document.getElementById("jobList").appendChild(li);

document.getElementById("jobTitle").value = "";
document.getElementById("company").value = "";
}