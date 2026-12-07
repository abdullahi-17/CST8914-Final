for (const button of document.querySelectorAll(".faq-item button")) {
  button.addEventListener("click", () => {
    const panel = document.getElementById(button.getAttribute("aria-controls"));
    const expanded = panel.hidden;
    panel.hidden = !expanded;
    button.setAttribute("aria-expanded", String(expanded));
  });
}

const programDialog = document.querySelector("#program-dialog");
const closeButton = programDialog.querySelector("button");
let dialogTrigger;

for (const button of document.querySelectorAll(".card button")) {
  button.addEventListener("click", () => {
    const card = button.closest(".card");
    programDialog.querySelector("#dialog-title").textContent = card.querySelector("h2").textContent;
    programDialog.querySelector("#dialog-description").textContent =
      card.querySelector(".program-description").textContent;
    dialogTrigger = button;

    // showModal makes the rest of the page inert and supports Escape.
    programDialog.showModal();
  });
}

programDialog.addEventListener("keydown", (event) => {
  // Close is the only focusable control, so both Tab directions stay here.
  if (event.key === "Tab") {
    event.preventDefault();
    closeButton.focus();
  }
});

programDialog.addEventListener("close", () => {
  if (dialogTrigger && !dialogTrigger.closest("[hidden]")) {
    dialogTrigger.focus();
  }
  dialogTrigger = null;
});

window.addEventListener("hashchange", () => {
  // A browser history action can change views while the dialog is open.
  if (programDialog.open && document.querySelector("#programs").hidden) {
    programDialog.close();
    document.querySelector("[data-view]:not([hidden]) h1").focus();
  }
});
