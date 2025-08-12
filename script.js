document.addEventListener('DOMContentLoaded', () => {
  const days = [
    "monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"
  ];

  days.forEach(day => {
    const todo_input = document.getElementById(`to-do_input_${day}`);
    const todo_list = document.getElementById(`todo-list-${day}`);
    const add_tasks = document.getElementById(`add_tasks_${day}`);

    let tasks = JSON.parse(localStorage.getItem(`tasks_${day}`)) || [];
    tasks.forEach(task => {
      rendertasks(task, todo_list, tasks, day);
    });

    if (add_tasks) {
      add_tasks.addEventListener('click', () => {
        const tasks_text = todo_input.value.trim();
        if (tasks_text === "") return;
        const newtasks = {
          id: Date.now(),
          text: tasks_text,
          is_completed: false,
        };
        tasks.push(newtasks);
        savetasks(tasks, day);
        rendertasks(newtasks, todo_list, tasks, day);
        todo_input.value = ""; // clear input
      });
    }
  });

  function rendertasks(task, todo_list, tasks, day) {
    const li = document.createElement("li");
    li.setAttribute("data-id", task.id);
    li.innerHTML = `
      <span>${task.text}</span>
      <button>Task Complete! (Finish Task)</button>
    `;
    if (task.is_completed) {
      li.classList.add('completed');
    }
    li.addEventListener("click", (e) => {
      if (e.target.tagName === "BUTTON") return;
      task.is_completed = !task.is_completed;
      li.classList.toggle('completed');
      savetasks(tasks, day);
    });
    li.querySelector('button').addEventListener('click', (e) => {
      e.stopPropagation();
      const idx = tasks.findIndex(t => t.id === task.id);
      if (idx > -1) tasks.splice(idx, 1);
      li.remove();
      savetasks(tasks, day);
    });
    todo_list.appendChild(li);
  }

  function savetasks(tasks, day) {
    localStorage.setItem(`tasks_${day}`, JSON.stringify(tasks));
  }
});