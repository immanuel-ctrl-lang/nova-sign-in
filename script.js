const form = document.getElementById("signinForm");
const email = document.getElementById("email");
const password = document.getElementById("password");
const remember = document.getElementById("remember");
const message = document.getElementById("message");
const togglePassword = document.getElementById("togglePassword");
const forgotBtn = document.getElementById("forgotBtn");
const signupBtn = document.getElementById("signupBtn");
const modal = document.getElementById("modal");
const modalClose = document.getElementById("modalClose");
const modalForm = document.getElementById("modalForm");
const modalEmail = document.getElementById("modalEmail");

function showMessage(text, type = "success") {
  message.textContent = text;
  message.className = `message show ${type === "error" ? "error" : ""}`;
}

togglePassword.addEventListener("click", () => {
  const visible = password.type === "text";
  password.type = visible ? "password" : "text";
  togglePassword.textContent = visible ? "SHOW" : "HIDE";
  togglePassword.setAttribute("aria-label", visible ? "Show password" : "Hide password");
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const emailValue = email.value.trim();
  const passwordValue = password.value;

  if (!emailValue || !email.checkValidity()) {
    showMessage("Please enter a valid email address.", "error");
    email.focus();
    return;
  }

  if (passwordValue.length < 6) {
    showMessage("Password must be at least 6 characters.", "error");
    password.focus();
    return;
  }

  if (remember.checked) {
    localStorage.setItem("novaRememberedEmail", emailValue);
  } else {
    localStorage.removeItem("novaRememberedEmail");
  }

  // This is a front-end demo. Replace this section with your real auth API.
  showMessage(`Welcome back, ${emailValue.split("@")[0]}. Demo sign-in successful.`);
});

const savedEmail = localStorage.getItem("novaRememberedEmail");
if (savedEmail) {
  email.value = savedEmail;
  remember.checked = true;
}

forgotBtn.addEventListener("click", () => {
  modalEmail.value = email.value;
  modal.showModal();
  setTimeout(() => modalEmail.focus(), 50);
});

signupBtn.addEventListener("click", () => {
  showMessage("Account creation is ready for your backend/auth provider.");
});

modalClose.addEventListener("click", () => modal.close());

modal.addEventListener("click", (event) => {
  const rect = modal.getBoundingClientRect();
  const inside =
    event.clientX >= rect.left &&
    event.clientX <= rect.right &&
    event.clientY >= rect.top &&
    event.clientY <= rect.bottom;

  if (!inside) modal.close();
});

modalForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!modalEmail.checkValidity()) {
    modalEmail.reportValidity();
    return;
  }

  modal.close();
  email.value = modalEmail.value.trim();
  showMessage("Demo reset link sent. Connect this form to your email service for real resets.");
});

document.querySelectorAll(".social-btn").forEach((button) => {
  button.addEventListener("click", () => {
    const provider = button.dataset.provider;
    showMessage(`${provider} authentication needs to be connected to your OAuth provider.`);
  });
});
