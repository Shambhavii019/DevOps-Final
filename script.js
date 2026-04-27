// Login functionality
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', function(event) {
        event.preventDefault();
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        const error = document.getElementById('error');

        if (username === 'admin' && password === 'password') {
            window.location.href = 'dashboard.html';
        } else {
            error.textContent = 'Invalid username or password';
        }
    });
}

// Logout functionality
const logoutButton = document.getElementById('logout');
if (logoutButton) {
    logoutButton.addEventListener('click', function() {
        window.location.href = 'index.html';
    });
}