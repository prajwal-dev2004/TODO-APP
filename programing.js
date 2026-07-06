

let input = document.getElementById("taskInput");

let button = document.getElementById("addBtn");

let list = document.getElementById("taskList");

button.addEventListener("click", function () {

    let task = input.value.trim();

    if (task === "") {
        alert("Please enter a task");
        return;
    }

    let li = document.createElement("li");

    // let span = document.createElement("span");

     li.textContent = task;

    let deleteBtn = document.createElement("button");

    deleteBtn.textContent = "Delete";

    deleteBtn.classList.add("delete");

    deleteBtn.addEventListener("click", function () {

        li.remove();

    });

    // li.appendChild(task);

    li.appendChild(deleteBtn);

    list.appendChild(li);

    input.value = "";

    input.focus();

});
