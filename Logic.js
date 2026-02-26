document.addEventListener("DOMContentLoaded", () => {
  const InputElement = document.getElementById("to-do");
  const addTaskButtton = document.getElementById("add-task-btn");
  const toDoList = document.getElementById("todo-list");

  let tasks = JSON.parse(localStorage.getItem("task")) || [];

  tasks.forEach((task) => renderTask(task));

  addTaskButtton.addEventListener("click", () => {
    const taskText = InputElement.value.trim();
    if (taskText === "") return;

    const newTask = {
      id: Date.now(),
      Text: taskText,
      completed: false,
    };

    tasks.push(newTask);
    saveTask();
    renderTask(newTask);
    InputElement.value = ""; // clear input
    console.log(tasks);
  });

  function renderTask(task) {
    const li= document.createElement("li");
    li.setAttribute("data-id",task.id);
    if(task.completed) li.classList.add("completed");
    li.innerHTML = `
    <span>${task.Text}</span>
    <button>delete</button>`;

    li.addEventListener("click",(e)=>{
      if (e.target.tagName === "BUTTON") return;
      task.completed = !task.completed;
      li.classList.toggle("completed");
      saveTask();

    });

    li.querySelector('button').addEventListener('click', (e)=>{
      e.stopPropagation() // prevent from firing
      tasks = tasks.filter(t =>t.id !== task.id);
      li.remove();
      saveTask();
    });

    toDoList.appendChild(li);
  }

  function saveTask() {
    localStorage.setItem("task", JSON.stringify(tasks));
  }
  
});

