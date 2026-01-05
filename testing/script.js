const input = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const tableBody = document.getElementById("task-table-body");

addBtn.addEventListener("click", () => {
    const taskText = input.value;
    if (taskText === "") return alert("Kuch toh likhen!");

    // Table ki Row banana (tr)
    const row = document.createElement("tr");

    row.innerHTML = `
        <td class="task-cell">${taskText}</td>
        <td>
            <button class="status-btn not-done">Not Done</button>
        </td>
    `;

    // Button ki Interactivity (Done/Not Done toggle)
    const statusBtn = row.querySelector(".status-btn");
    const taskCell = row.querySelector(".task-cell");

    statusBtn.addEventListener("click", () => {
        if (statusBtn.innerText === "Not Done") {
            statusBtn.innerText = "Done";
            statusBtn.classList.replace("not-done", "done");
            taskCell.classList.add("completed-text");
        } else {
            statusBtn.innerText = "Not Done";
            statusBtn.classList.replace("done", "not-done");
            taskCell.classList.remove("completed-text");
        }
    });

    tableBody.appendChild(row);
    input.value = ""; // Input clear
});
