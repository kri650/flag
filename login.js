// Show/hide password
document.getElementById("togglePassword").addEventListener("click", () => {
  const password = document.getElementById("password");
  password.type = password.type === "password" ? "text" : "password";
});

// Login validation
document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  const storedData = localStorage.getItem("user_" + email);

  if (!storedData) {
    alert("No account found with this email. Please register.");
    return;
  }

  const userData = JSON.parse(storedData);

  if (userData.password !== password) {
    alert("Incorrect password. Try again!");
    return;
  }

  alert(`✨ Welcome back, ${userData.firstName}!`);
  // TODO: Redirect to dashboard or homepage
});
