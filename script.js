const form = document.getElementById("survey-form");
const note = document.getElementById("form-note");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  note.textContent =
    "Thanks. This form is a demo, so nothing was sent and nothing was stored.";
});
