const inputElement = document.querySelector(".nova-tarefa-input");
const addTaskButton = document.querySelector(".nova-tarefa-botao");

const taskContainer = document.querySelector(".container-tarefas");

const validateInput = () => inputElement.value.trim().length > 0;

// checa se esta valido ou nao.
const handleAddTask = () => {
  const inputIsValid = validateInput();

  if (!inputIsValid) {
    return inputElement.classList.add("error");
  }

  const taskItemContainer = document.createElement("div");
  taskItemContainer.classList.add("task-item");

  const taskContent = document.createElement("p");
  taskContent.innerText = inputElement.value;

  taskContent.addEventListener("click", () => handleClick(taskContent));

  // icone de lixeira tirado do fontawesome - nao esquecer desse site.
  const deleteItem = document.createElement("svg");
  deleteItem.classList.add("fa-solid");
  deleteItem.classList.add("fa-trash");

  deleteItem.addEventListener("click", () =>
    handleDeleteClick(taskItemContainer, taskContent),
  );

  taskItemContainer.appendChild(taskContent);
  taskItemContainer.appendChild(deleteItem);

  taskContainer.appendChild(taskItemContainer);

  inputElement.value = "";

  updateLocalStorage();
};

//loop que passa por todos os filhos do taskContainer
const handleClick = (taskContent) => {
  const tasks = taskContainer.childNodes;
  for (const task of tasks) {
    const currentTaskIsBeingClicked = task.firstChild.isSameNode(taskContent);

    if (currentTaskIsBeingClicked) {
      task.firstChild.classList.toggle("completed");
    }
  }

  updateLocalStorage();
};

// nao esta funcionando nao sei onde quebrou, esse codigo era pra funcionar o delete mas nao foi
const handleDeleteClick = (taskItemContainer, taskContent) => {
  const tasks = taskContainer.childNodes;

  for (const task of tasks) {
    const currentTaskIsBeingClicked = task.firstChild.isSameNode(taskContent);

    if (currentTaskIsBeingClicked) {
      taskItemContainer.remove();
    }
  }

  updateLocalStorage();
};

// maneira de tirar o vermelhor do error arrumei o erro so ta um pouco lento
const handleInputChange = () => {
  const inputIsValid = validateInput();

  if (inputIsValid) {
    return inputElement.classList.remove("error");
  }
};

// manter as tarefas no local storage e continuar na pagina mesmo que recarregue.
const updateLocalStorage = () => {
  const tasks = taskContainer.childNodes;

  const localStorageTasks = [...tasks].map((task) => {
    const content = task.firstChild;
    const isCompleted = content.classlist.contains("completed");

    return { description: content.innerText, isCompleted };
  });

  localStorage.setItem("tasks", JSON.stringify(localStorageTasks));
};

const refreshTasksUsingLocalStorage = () => {
  const tasksFromLocalStorage = JSON.parse(localStorage.getItem("tasks"));

  /* era pra guardar funcoes no local storage mas assim que essa funcao é colocada nao da mais pra adicionar tarefas novas
  if (!tasksFromLocalStorage) return;

  for (const taks of tasksFromLocalStorage) {
    const taskItemContainer = document.createElement("div");
    taskItemContainer.classList.add("task-item");

    const taskContent = document.createElement("p");
    taskContent.innerText = task.description;

    taskContent.addEventListener("click", () => handleClick(taskContent));

    const deleteItem = document.createElement("i");
    deleteItem.classList.add("fa-solid");
    deleteItem.classList.add("fa-trash");

    deleteItem.addEventListener("click", () =>
      handleDeleteClick(taskItemContainer, taskContent),
    );

    taskItemContainer.appendChild(taskContent);
    taskItemContainer.appendChild(deleteItem);

    taskContainer.appendChild(taskItemContainer);
  }*/
};

refreshTasksUsingLocalStorage();

addTaskButton.addEventListener("click", () => handleAddTask());

inputElement.addEventListener("change", () => handleInputChange());

/* tentei fazer a função de mostrar senha mas nao consegui fazer funcionar*/
/* const senha = document.getElementById("senha");
const mostrarSenha = document.getElementById("mostrarSenha");

mostrarSenha.addEventListener("click", function () {
  if (senha.type === "password") {
    senha.type = "text";
  } else {
    senha.type = "password";
  }
});*/