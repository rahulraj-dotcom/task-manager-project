const addButton = document.querySelector("#addTask")
const taskOverlay = document.querySelector("#task-overlay")
const taskList = document.querySelector("#task-list")
const submitButton = document.querySelector("#task-submit")
const inp1 = document.querySelector(".inp1")
const inp2 = document.querySelector(".inp2")
const inp3 = document.querySelector(".inp3")
const inp4 = document.querySelector("#inp4")
const overlayCross = document.querySelector("#overlay-cross")
const formButton = document.querySelector("#formButton")
const form = document.querySelector("#attributes-form-div")
const completeCountSpan = document.querySelector("#completed-box span")
const pendingCountSpan = document.querySelector("#pending-box span")
const totalCountSpan = document.querySelector("#total-box span")


addButton.addEventListener("click", () => {
    taskOverlay.style.display = "flex";
})

submitButton.addEventListener("click", (events) => {

    events.preventDefault();

    let taskName = inp1.value;
    let taskCategory = inp2.value;
    let taskDescription = inp3.value;


    if (taskName.trim() === "" || taskCategory.trim() === "" || taskDescription.trim() === "") return;

    taskList.innerHTML += `<div class="taskes" data-status="pending">
                <div class="task">
                    <div id="task-top">
                        <h2>Task Name : <span>${taskName}</span></h2>
                        <h2>Task category : <span>${taskCategory}</span></h2>
                        <h2>Task description : <span>${taskDescription}</span></h2>
                    </div>
                    <div id="task-bottom">
                        <button class="complete-button">Complete</button>
                        <button class="pending-button">Pending</button>
                        <button class="delete-btn">Delete</button>
                    </div>
                </div>
            </div>`

            taskOverlay.style.display = "none";

            inp1.value = "";
            inp2.value = "";
            inp3.value = "";

            totalCount++;
            pendingCount++;

            totalCountSpan.textContent = totalCount;
            pendingCountSpan.textContent = pendingCount;

})

let totalCount = 0;
let completeCount = 0;
let pendingCount = 0;

taskList.addEventListener("click", (e) => {
    if (e.target.classList.contains("delete-btn")) {

    const task = e.target.closest(".taskes");

    if (task.dataset.status === "pending") {
        pendingCount--;
        pendingCountSpan.textContent = pendingCount;
    } else {
        completeCount--;
        completeCountSpan.textContent = completeCount;
    }

    totalCount--;
    totalCountSpan.textContent = totalCount;

    task.remove();
}

    if (e.target.classList.contains("complete-button")) {

    const task = e.target.closest(".taskes");

    if (task.dataset.status === "pending") {

        task.dataset.status = "complete";

        completeCount++;
        pendingCount--;

        completeCountSpan.textContent = completeCount;
        pendingCountSpan.textContent = pendingCount;
    }
}

    if (e.target.classList.contains("pending-button")) {

    const task = e.target.closest(".taskes");

    if (task.dataset.status === "complete") {

        task.dataset.status = "pending";

        completeCount--;
        pendingCount++;

        completeCountSpan.textContent = completeCount;
        pendingCountSpan.textContent = pendingCount;
    }
}
})

    overlayCross.addEventListener("click", () => {
    taskOverlay.style.display = "none";
})

formButton.addEventListener("click", (events) => {

    events.preventDefault();

    let attributes = inp4.value;
    let attributeValue = inp4.getAttribute("value");

    console.log(inp4.getAttribute("value"));


    form.innerHTML += `
        <div id="output-box">
            <h3>input.value : <span>${attributes}</span></h3>
            <h3>input.getAttribute("value") : <span>${attributeValue}</span></h3>
        </div>`
})
