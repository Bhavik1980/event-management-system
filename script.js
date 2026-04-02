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
      ${event.name} - ${event.date}
      <button onclick="deleteEvent(${index})">X</button>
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
}

function deleteEvent(index) {
  events.splice(index, 1);
  saveEvents();
  displayEvents();
}

displayEvents();