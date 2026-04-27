document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault(); // This stops the page from refreshing

    const role = document.getElementById('role').value;
    const user = document.getElementById('username').value;
    const pass = document.getElementById('password').value;
    const message = document.getElementById('message');

    if (role === "admin") {
        // Logic for Admin
        if (user === "admin123" && pass === "adminpass") {
            alert("Welcome Admin! Redirecting...");
            // window.location.href = "admin_dashboard.html"; 
        } else {
            message.innerText = "Invalid Admin Credentials!";
            message.style.color = "red";
        }
    } else {
        // Logic for User
        if (user === "user123" && pass === "userpass") {
            alert("Welcome User! Redirecting...");
            // window.location.href = "user_home.html";
        } else {
            message.innerText = "Invalid User Credentials!";
            message.style.color = "red";
        }
    }
});