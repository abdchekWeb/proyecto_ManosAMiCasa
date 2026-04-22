function togglePassword() {
  const input = document.getElementById("password");
  input.type = input.type === "password" ? "text" : "password";
}

document.getElementById("form").addEventListener("submit", function(e) {
  const password = document.getElementById("password").value;

  if (password.length < 8) {
    alert("La contraseña debe tener al menos 8 caracteres");
    e.preventDefault();
  }
});

function irAyuda() {
  // Redirigir a página de contratar servicio
  window.location.href = "ayuda.html";
}

function irTrabajo() {
  // Redirigir a página de buscar empleo
  window.location.href = "trabajo.html";
}

/* Volver */

document.querySelector(".top-bar").addEventListener("click", () => {
  if (window.history.length > 1) {
    window.history.back();
  } else {
    window.location.href = "../index.html";
  }
});