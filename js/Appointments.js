const list = document.querySelector(".list");

if (list) {
  const appointments = JSON.parse(localStorage.getItem("appointments")) || [];
  const render = () => {
    let html = "";
    appointments.forEach((element, index) => {
      html += `
      <div class="border rounded p-3 mb-3 bg-light">
        <h6 class="mb-2 text-primary">${element.name}</h6>
        <p class="mb-1 text-muted"><small>Email:</small> ${element.email}</p>
        <p class="mb-1 text-muted"><small>Date:</small> ${element.date}</p>
        <p class="mb-2 text-muted"><small>Time:</small> ${element.time}</p>
        <p class="mb-2 text-muted"><small>Department:</small> ${element.department}</p>
        <div class="d-flex justify-content-end gap-2">
          <button class="btn btn-sm btn-outline-danger delete-btn" data-index="${index}">Delete</button>
        </div>
      </div>
    `;
    });

    list.innerHTML = html;
    const deleteBtn = document.querySelectorAll(".delete-btn");
    deleteBtn.forEach((btn) => {
      btn.addEventListener("click", () => {
        const index = btn.getAttribute("data-index");
        removeApp(index);
      });
    });
  };
  render();
  function removeApp(index) {
    appointments.splice(index, 1);
    localStorage.setItem("appointments", JSON.stringify(appointments));
    render();
  }
}
