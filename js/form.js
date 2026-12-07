const inquiryForm = document.querySelector("#inquiry-form");
const formErrors = document.querySelector("#form-errors");
const formErrorLinks = document.querySelector("#form-error-links");
const formSuccess = document.querySelector("#form-success");

const requiredMessages = {
  "full-name": "Enter your full name.",
  email: "Enter your email address.",
  "program-interest": "Select a program of interest.",
  message: "Enter a message about your inquiry.",
  agreement: "Check the box to confirm this is a practice inquiry."
};

const inquiryFields = [...inquiryForm.querySelectorAll("[required]")];

function getFieldError(field) {
  const empty = field.type === "checkbox" ? !field.checked : !field.value.trim();
  if (empty || field.validity.valueMissing) {
    return requiredMessages[field.id];
  }
  if (field.validity.typeMismatch) {
    return "Enter an email address such as learner@example.com.";
  }
  return "";
}

function showFieldError(field, message) {
  const error = document.getElementById(field.id + "-error");
  error.textContent = message;
  error.hidden = !message;

  // A screen reader can read this field's error when the field receives focus.
  if (message) {
    field.setAttribute("aria-invalid", "true");
    field.setAttribute("aria-describedby", error.id);
  } else {
    field.removeAttribute("aria-invalid");
    field.removeAttribute("aria-describedby");
  }
}

function updateErrorLinks() {
  formErrorLinks.replaceChildren();

  for (const field of inquiryFields) {
    if (field.getAttribute("aria-invalid") !== "true") {
      continue;
    }

    const item = document.createElement("li");
    const link = document.createElement("a");
    link.href = "#" + field.id;
    link.textContent = document.getElementById(field.id + "-error").textContent;
    link.addEventListener("click", (event) => {
      // Move directly to the field without changing the SPA route.
      event.preventDefault();
      field.focus();
    });
    item.append(link);
    formErrorLinks.append(item);
  }

  formErrorLinks.hidden = formErrorLinks.childElementCount === 0;
}

function updateEditedField(event) {
  const field = event.target;
  formSuccess.textContent = "";
  if (field.getAttribute("aria-invalid") === "true") {
    showFieldError(field, getFieldError(field));
    updateErrorLinks();
    if (formErrorLinks.hidden) {
      formErrors.textContent = "";
    }
  }
}

inquiryForm.addEventListener("input", updateEditedField);
inquiryForm.addEventListener("change", updateEditedField);

inquiryForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formErrors.textContent = "";
  formSuccess.textContent = "";
  let firstInvalidField;

  for (const field of inquiryFields) {
    const message = getFieldError(field);
    showFieldError(field, message);
    if (message && !firstInvalidField) {
      firstInvalidField = field;
    }
  }

  updateErrorLinks();

  if (firstInvalidField) {
    firstInvalidField.focus();
    formErrors.textContent = "Check the fields marked with an error and submit again.";
    return;
  }

  inquiryForm.reset();
  formSuccess.textContent = "Practice inquiry complete. Your entries were cleared and nothing was sent.";
});
