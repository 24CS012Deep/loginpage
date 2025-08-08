const form = document.getElementById("registrationForm");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  let isValid = true;

  // Clear previous errors
  document.querySelectorAll(".error").forEach(el => el.textContent = "");

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;
  const age = document.getElementById("age").value;
  const gender = document.querySelector('input[name="gender"]:checked');

  if (name === "") {
    document.getElementById("nameError").textContent = "Name is required";
    isValid = false;
  }

  if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
    document.getElementById("emailError").textContent = "Invalid email";
    isValid = false;
  }

  if (password.length < 6) {
    document.getElementById("passwordError").textContent = "Password must be at least 6 characters";
    isValid = false;
  }

  if (password !== confirmPassword) {
    document.getElementById("confirmPasswordError").textContent = "Passwords do not match";
    isValid = false;
  }

  if (age < 1 || age > 100) {
    document.getElementById("ageError").textContent = "Enter valid age";
    isValid = false;
  }

  if (!gender) {
    document.getElementById("genderError").textContent = "Select gender";
    isValid = false;
  }

  if (isValid) {
    alert("Registration Successful!");
    form.reset();
    document.getElementById("strengthBar").style.width = "0%";
  }
});

