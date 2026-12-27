const form = document.getElementById("survey-form");
const note = document.getElementById("form-note");
const nameField = document.getElementById("name");
const submit = document.getElementById("submit");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = nameField.value.trim();
  const greeting = name ? "Thanks, " + name + ". " : "Thanks. ";

  note.textContent =
    greeting +
    "This form is a demo, so nothing was sent and nothing was stored. The answers above stayed in your browser.";
  note.classList.add("sent");

  submit.textContent = "Feedback recorded (demo)";
  submit.classList.add("done");
  note.scrollIntoView({ behavior: "smooth", block: "center" });
});

form.addEventListener("input", () => {
  if (!submit.classList.contains("done")) return;
  submit.textContent = "Send feedback";
  submit.classList.remove("done");
  note.textContent = "This is a demo form built as a portfolio piece. Nothing you type is sent or stored.";
  note.classList.remove("sent");
});
