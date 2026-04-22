/* LOGIN */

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