function add() {
    let task = document.getElementById("task").value;
    let time = document.getElementById("time").value;

    if (task == "" || time == "") {
        alert("Enter task and time");
        return;
    }
    let li = document.createElement("li");
    li.innerHTML = task + " - " + time;
    let complete = document.createElement("button");
    complete.innerText = "Complete";
    complete.className = "done";

    complete.onclick = function() {
        document.getElementById("completed").appendChild(li);
        complete.remove();
    };

    let del = document.createElement("button");
    del.innerText = "Delete";
    del.className = "delete";

    del.onclick = function() {
        li.remove();
    };

    li.appendChild(complete);
    li.appendChild(del);

    document.getElementById("pending").appendChild(li);

    document.getElementById("task").value = "";
    document.getElementById("time").value = "";

}
