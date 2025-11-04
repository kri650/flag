// Toggle Password Visibility
document.getElementById('togglePassword').addEventListener('click', () => {
  const passwordField = document.getElementById('password');
  const type = passwordField.getAttribute('type') === 'password' ? 'text' : 'password';
  passwordField.setAttribute('type', type);
});

// Form Submission & LocalStorage
document.getElementById('registerForm').addEventListener('submit', (e) => {
  e.preventDefault();

  const firstName = document.getElementById('first-name').value.trim();
  const lastName = document.getElementById('last-name').value.trim();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;

  if (!firstName || !lastName || !email || !password) {
    alert("Please fill out all fields.");
    return;
  }

  const user = {
    firstName,
    lastName,
    email,
    password,
  };

  localStorage.setItem('registeredUser', JSON.stringify(user));
  alert("🎉 Account created successfully!");
  document.getElementById('registerForm').reset();
});

// Password toggle logic
document.getElementById("togglePassword").addEventListener("click", () => {
  const password = document.getElementById("password");
  password.type = password.type === "password" ? "text" : "password";
});

// Registration form logic
document.getElementById("registerForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const firstName = document.getElementById("first-name").value.trim();
  const lastName = document.getElementById("last-name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const termsChecked = document.getElementById("terms").checked;

  if (!termsChecked) {
    alert("Please agree to the Terms & Conditions.");
    return;
  }

  const userData = {
    firstName,
    lastName,
    email,
    password,
  };

  localStorage.setItem("user_" + email, JSON.stringify(userData));
  alert("Registration Successful!");

  // Optional: Redirect or clear form
  this.reset();
});

