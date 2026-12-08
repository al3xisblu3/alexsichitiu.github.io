const controls = document.querySelector(".view-controls");
const buttons = controls.querySelectorAll("button");

function showView(selected) {
  for (const button of buttons) {
    const active = button === selected;
    const panel = document.getElementById(button.getAttribute("aria-controls"));
    button.setAttribute("aria-pressed", String(active));
    panel.hidden = !active;
  }
}

for (const button of buttons) {
  button.addEventListener("click", () => showView(button));
}

showView(buttons[0]);
controls.hidden = false;
