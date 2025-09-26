document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const emailInput = document.getElementById("email");
  const emailError = document.getElementById("emailError");

  const emailValue = emailInput.value.trim();
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!regex.test(emailValue)) {
    emailError.textContent = "Por favor, ingresa un correo válido.";
    emailInput.classList.add("invalid");
  } else {
    emailError.textContent = "";
    emailInput.classList.remove("invalid");
    alert("✅ Login exitoso con: " + emailValue);

  }
});
