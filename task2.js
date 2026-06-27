let total = 0;

document.getElementById("add").onclick = function () {

    let day = document.getElementById("day").value;
    let date = document.getElementById("date").value;
    let month = document.getElementById("month").value;
    let expense = document.getElementById("expense").value;
    let amount = document.getElementById("amount").value;

    if (day == "" || date == "" || month == "" || expense == "" || amount == "") {
        alert("Please fill all fields");
        return;
    }

    let li = document.createElement("li");

    li.innerHTML = day + ", " + date+ " " + month + " - " + expense + " : ₹" + amount;

    document.getElementById("list").appendChild(li);

    total = total + Number(amount);

    document.getElementById("total").innerHTML = total;

    document.getElementById("day").value = "";
    document.getElementById("date").value = "";
    document.getElementById("month").value = "";
    document.getElementById("expense").value = "";
    document.getElementById("amount").value = "";
}