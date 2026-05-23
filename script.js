const loginBtn = document.getElementById("loginBtn");
const registerBtn = document.getElementById("registerBtn");

const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

// Switch to Login
loginBtn.addEventListener("click", () => {
    loginForm.classList.add("active-form");
    registerForm.classList.remove("active-form");

    loginBtn.classList.add("active");
    registerBtn.classList.remove("active");
});

// Switch to Register
registerBtn.addEventListener("click", () => {
    registerForm.classList.add("active-form");
    loginForm.classList.remove("active-form");

    registerBtn.classList.add("active");
    loginBtn.classList.remove("active");
});

// Login Submit
loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Login Successful!");
});

// Register Submit
registerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Registration Successful!");
});