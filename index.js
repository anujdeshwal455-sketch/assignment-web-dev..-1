const form = document.getElementById("eventForm");
const container = document.getElementById("eventContainer");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("eventName").value;
  const date = document.getElementById("eventDate").value;
  const desc = document.getElementById("eventDesc").value;

  // Create card
  const card = document.createElement("div");
  card.classList.add("eventCard");

  card.innerHTML = `
    <span class="deleteBtn">X</span>
    <h3>${name}</h3>
    <p><b>Date:</b> ${date}</p>
    <p>${desc}</p>
  `;

  container.appendChild(card);

  // Clear form
  form.reset();
});

// Event Delegation
container.addEventListener("click", function(e) {

  // Delete Event
  if (e.target.classList.contains("deleteBtn")) {
    e.target.parentElement.remove();
  }

  // Highlight Card
  if (e.target.closest(".eventCard")) {
    document.querySelectorAll(".eventCard").forEach(card => {
      card.classList.remove("active");
    });

    e.target.closest(".eventCard").classList.add("active");
  }
});