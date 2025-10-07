const form = document.querySelector(".formList");

if (form) {
  form.onsubmit = (e) => {
    e.preventDefault();

    const appointment = {
      name: e.target.name.value,
      email: e.target.email.value,
      date: e.target.date.value,
      time: e.target.time.value,
      department: e.target.department.value,
    };

    // Get existing appointments or initialize empty array
    let appointments = JSON.parse(localStorage.getItem("appointments")) || [];

    // Add new appointment
    appointments.push(appointment);

    // Save back to localStorage
    localStorage.setItem("appointments", JSON.stringify(appointments));

    // Reset form
    form.reset();
  };
}
