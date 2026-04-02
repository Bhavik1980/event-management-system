let events = JSON.parse(localStorage.getItem("events")) || [];

function saveEvents() {
  localStorage.setItem("events", JSON.stringify(events));
}

function displayEvents() {
  const list = document.getElementById("eventList");
  list.innerHTML = "";

  events.forEach((event, index) => {
    const li = document.createElement("li");

    li.innerHTML = `
      <div class="event-info">
        <strong>${event.name}</strong>
        <div class="event-date">${event.date}</div>
      </div>
      <div class="actions">
        <button class="edit-btn" onclick="editEvent(${index})">Edit</button>
        <button class="delete-btn" onclick="deleteEvent(${index})">Delete</button>
      </div>
    `;

    list.appendChild(li);
  });
}

function addEvent() {
  const name = document.getElementById("eventName").value;
  const date = document.getElementById("eventDate").value;

  if (name === "" || date === "") {
    alert("Please fill all fields");
    return;
  }

  events.push({ name, date });
  saveEvents();
  displayEvents();

  document.getElementById("eventName").value = "";
  document.getElementById("eventDate").value = "";
}

function deleteEvent(index) {
  events.splice(index, 1);
  saveEvents();
  displayEvents();
}

function editEvent(index) {
  const newName = prompt("Edit event name:", events[index].name);
  const newDate = prompt("Edit event date (YYYY-MM-DD):", events[index].date);

  if (newName && newDate) {
    events[index] = { name: newName, date: newDate };
    saveEvents();
    displayEvents();
  }
}

displayEvents();