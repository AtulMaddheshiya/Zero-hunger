function register() {
    let user = document.getElementById("regUser").value;
    let pass = document.getElementById("regPass").value;

    localStorage.setItem("user", user);
    localStorage.setItem("pass", pass);

    alert("Registered Successfully!");
}

function login() {
    let user = document.getElementById("loginUser").value;
    let pass = document.getElementById("loginPass").value;

    let storedUser = localStorage.getItem("user");
    let storedPass = localStorage.getItem("pass");

    if(user === storedUser && pass === storedPass) {
        alert("Login Successful");
        window.location.href = "donate.html";
    } else {
        alert("Invalid Credentials");
    }
}

function donate() {
    let food = document.getElementById("food").value;
    let qty = document.getElementById("qty").value;

    alert("Donation Submitted: " + food + " (" + qty + ")");
}
// Register
function register() {
    fetch('/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            username: document.getElementById("regUser").value,
            email: document.getElementById("regEmail").value,
            dob: document.getElementById("regDOB").value,
            password: document.getElementById("regPass").value
        })
    })
    .then(res => res.text())
    .then(data => alert(data));
}

// Login
function login() {
    fetch('/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            username: document.getElementById("loginUser").value,
            password: document.getElementById("loginPass").value
        })
    })
    .then(res => res.text())
    .then(data => {
        alert(data);
        if(data === "Login Successful") {
            window.location.href = "donate.html";
        }
    });
}

// Donate
function donate() {
    fetch('/donate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            food: document.getElementById("food").value,
            quantity: document.getElementById("qty").value,
            location: document.getElementById("location").value
        })
    })
    .then(res => res.text())
    .then(data => alert(data));
}