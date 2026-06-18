const taskForm = document.getElementById("task-form");
const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");
const progressPercent = document.getElementById("progressPercent");

const searchTask = document.getElementById("searchTask");
const filterTask = document.getElementById("filterTask");

const clearCompletedBtn =
document.getElementById("clearCompletedBtn");

const clearAllBtn =
document.getElementById("clearAllBtn");

const darkModeBtn =
document.getElementById("darkModeBtn");

let tasks =
JSON.parse(
localStorage.getItem("tasks")
) || [];

/* -------------------------
   SAVE
------------------------- */

function saveTasks(){

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}

/* -------------------------
   ADD TASK
------------------------- */

taskForm.addEventListener(
    "submit",
    function(e){

        e.preventDefault();

        const title =
        document.getElementById(
            "taskTitle"
        ).value;

        const description =
        document.getElementById(
            "taskDescription"
        ).value;

        const priority =
        document.getElementById(
            "priority"
        ).value;

        const dueDate =
        document.getElementById(
            "dueDate"
        ).value;

        const task = {

            id: Date.now(),

            title,

            description,

            priority,

            dueDate,

            completed:false
        };

        tasks.push(task);

        saveTasks();

        renderTasks();

        taskForm.reset();
    }
);

/* -------------------------
   DELETE
------------------------- */

function deleteTask(id){

    if(
        !confirm(
            "Delete this task?"
        )
    ){
        return;
    }

    tasks =
    tasks.filter(
        task => task.id !== id
    );

    saveTasks();

    renderTasks();
}

/* -------------------------
   COMPLETE
------------------------- */

function toggleComplete(id){

    const task =
    tasks.find(
        task => task.id === id
    );

    if(task){

        task.completed =
        !task.completed;

        saveTasks();

        renderTasks();
    }
}

/* -------------------------
   EDIT
------------------------- */

function editTask(id){

    const task =
    tasks.find(
        task => task.id === id
    );

    if(!task) return;

    const newTitle =
    prompt(
        "Task Title",
        task.title
    );

    if(newTitle === null) return;

    const newDescription =
    prompt(
        "Description",
        task.description
    );

    if(newDescription === null) return;

    task.title =
    newTitle;

    task.description =
    newDescription;

    saveTasks();

    renderTasks();
}

/* -------------------------
   PRIORITY CLASS
------------------------- */

function getPriorityClass(priority){

    if(priority === "High")
        return "high";

    if(priority === "Medium")
        return "medium";

    return "low";
}

/* -------------------------
   STATS
------------------------- */

function updateStats(){

    const total =
    tasks.length;

    const completed =
    tasks.filter(
        task => task.completed
    ).length;

    const pending =
    total - completed;

    const progress =
    total === 0
        ? 0
        : Math.round(
            (completed / total)
            * 100
        );

    totalTasks.textContent =
    total;

    completedTasks.textContent =
    completed;

    pendingTasks.textContent =
    pending;

    progressPercent.textContent =
    progress + "%";
}

/* -------------------------
   RENDER TASKS
------------------------- */

function renderTasks(){

    taskList.innerHTML = "";

    const search =
    searchTask.value
    .toLowerCase();

    const filter =
    filterTask.value;

    let filteredTasks =
    tasks.filter(task => {

        const matchesSearch =

        task.title
        .toLowerCase()
        .includes(search)

        ||

        task.description
        .toLowerCase()
        .includes(search);

        let matchesFilter =
        true;

        if(filter === "completed"){

            matchesFilter =
            task.completed;
        }

        else if(
            filter === "pending"
        ){

            matchesFilter =
            !task.completed;
        }

        else if(
            ["High","Medium","Low"]
            .includes(filter)
        ){

            matchesFilter =
            task.priority === filter;
        }

        return (
            matchesSearch &&
            matchesFilter
        );
    });

    if(
        filteredTasks.length === 0
    ){

        taskList.innerHTML = `

        <div class="empty-state">

            <i class="fas fa-tasks"></i>

            <h3>No Tasks Found</h3>

            <p>
            Add a task to get started.
            </p>

        </div>

        `;

        updateStats();

        return;
    }

    filteredTasks.forEach(task => {

        taskList.innerHTML += `

        <div class="
            task-item
            ${task.completed
                ? "completed"
                : ""}
        ">

            <div class="task-left">

                <div class="task-title">

                    ${task.title}

                </div>

                <div class="task-description">

                    ${task.description}

                </div>

                <div class="task-date">

                    Due:
                    ${task.dueDate}

                </div>

            </div>

            <div class="task-right">

                <div class="
                    priority
                    ${getPriorityClass(
                        task.priority
                    )}
                ">

                    ${task.priority}

                </div>

                <div class="task-actions">

                    <button
                        class="complete-btn"
                        onclick="
                        toggleComplete(
                        ${task.id}
                        )
                    ">

                        ${
                        task.completed
                        ? "Undo"
                        : "Done"
                        }

                    </button>

                    <button
                        class="edit-btn"
                        onclick="
                        editTask(
                        ${task.id}
                        )
                    ">

                        Edit

                    </button>

                    <button
                        class="delete-btn"
                        onclick="
                        deleteTask(
                        ${task.id}
                        )
                    ">

                        Delete

                    </button>

                </div>

            </div>

        </div>

        `;
    });

    updateStats();
}

/* -------------------------
   SEARCH
------------------------- */

searchTask.addEventListener(
    "input",
    renderTasks
);

/* -------------------------
   FILTER
------------------------- */

filterTask.addEventListener(
    "change",
    renderTasks
);

/* -------------------------
   CLEAR COMPLETED
------------------------- */

clearCompletedBtn
.addEventListener(
    "click",
    () => {

        tasks =
        tasks.filter(
            task =>
            !task.completed
        );

        saveTasks();

        renderTasks();
    }
);

/* -------------------------
   CLEAR ALL
------------------------- */

clearAllBtn
.addEventListener(
    "click",
    () => {

        if(
            !confirm(
            "Delete all tasks?"
            )
        ){
            return;
        }

        tasks = [];

        saveTasks();

        renderTasks();
    }
);

/* -------------------------
   DARK MODE
------------------------- */

function updateThemeText(){

    const text =
    document.getElementById(
        "themeText"
    );

    const isLight =
    document.body
    .classList
    .contains(
        "light-mode"
    );

    text.textContent =
    isLight
    ? "Switch to Dark"
    : "Switch to Light";
}

function toggleTheme(){

    document.body.classList.toggle(
        "light-mode"
    );

    const isLight =
    document.body.classList.contains(
        "light-mode"
    );

    localStorage.setItem(
        "theme",
        isLight
        ? "light"
        : "dark"
    );

    updateThemeText();
}

darkModeBtn.addEventListener(
    "click",
    toggleTheme
);

if(
    localStorage.getItem(
        "theme"
    ) === "light"
){

    document.body.classList.add(
        "light-mode"
    );
}

updateThemeText();

/* -------------------------
   INITIAL LOAD
------------------------- */

renderTasks();