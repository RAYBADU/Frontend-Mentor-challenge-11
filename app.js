const errorMessage1 = document.getElementById("first-name-error");
const errorMessage2 = document.getElementById("last-name-error");
const errorMessage3 = document.getElementById("email-error");
const errorMessage4 = document.getElementById("radio-error");
const errorMessage5 = document.getElementById("message-error");
const errorMessage6 = document.getElementById("checkbox-error");
const submitBtn = document.getElementById("submit-btn");
const firstName = document.getElementById("first-name-input");
const lastName = document.getElementById("last-name-input");
const email = document.getElementById("email");
const message = document.getElementById("message");
const checkbox = document.getElementById("checkbox");
const radio = document.querySelectorAll("input[type='radio']");
const successCard = document.getElementById("success");

submitBtn.addEventListener("click", () => {
  console.log("clicked");

  let hasError = false;

  // First Name
  if (firstName.value.trim() === "") {
    errorMessage1.textContent = "This field is required";
    hasError = true;
    firstName.style.borderColor = "red";
  } else {
    errorMessage1.textContent = "";
    firstName.style.borderColor = "black";
  }
  // Last Name
  if (lastName.value.trim() === "") {
    errorMessage2.textContent = "This field is required";
    hasError = true;
    lastName.style.borderColor = "red";
  } else {
    errorMessage2.textContent = "";
    lastName.style.borderColor = "black";
  }
  // Email Address
  if (email.value.trim() === "") {
    errorMessage3.textContent = "This field is required";
    hasError = true;
    email.style.borderColor = "red";
  } else if (!email.value.includes("@")) {
    errorMessage3.textContent = "Please enter a valid email address";
    email.style.borderColor = "red";
  } else {
    errorMessage3.textContent = "";
    email.style.borderColor = "black";
  }

  // Radio buttons
  if (!document.querySelector('input[type="radio"]:checked')) {
    errorMessage4.textContent = "Please select a query type";
    hasError = true;
  } else {
    errorMessage4.textContent = "";
  }
  // Message
  if (message.value.trim() === "") {
    errorMessage5.textContent = "This field is required";
    hasError = true;
    message.style.borderColor = "red";
  } else {
    errorMessage5.textContent = "";
    message.style.borderColor = "black";
  }
  // Checkbox
  if (!checkbox.checked) {
    errorMessage6.textContent =
      "To submit this form, please consent to being contacted";
    hasError = true;
  } else {
    errorMessage6.textContent = "";
  }

  if (!hasError) {
    successCard.classList.remove("hidden");
  }
});
