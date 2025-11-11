document.addEventListener('DOMContentLoaded', function() {
    const registerForm = document.querySelector('#registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleRegister();
        });
    }
});

function handleRegister() {
    const firstNameEl = document.querySelector('#firstName');
    const lastNameEl = document.querySelector('#lastName');
    const usernameEl = document.querySelector('#registerUsername');
    const emailEl = document.querySelector('#registerEmail');
    const passwordEl = document.querySelector('#registerPassword');
    const confirmPasswordEl = document.querySelector('#confirmPassword');
    const termsEl = document.querySelector('#acceptTerms');

    const firstName = firstNameEl?.value.trim();
    const lastName = lastNameEl?.value.trim();
    const username = usernameEl?.value.trim();
    const email = emailEl?.value.trim();
    const password = passwordEl?.value.trim();
    const confirmPassword = confirmPasswordEl?.value.trim();

    if (!firstName || !lastName || !username || !email || !password || !confirmPassword) {
        showAlert('#registerForm', 'Please fill all fields', 'warning');
        return;
    }

    if (password !== confirmPassword) {
        showAlert('#registerForm', 'Passwords do not match', 'danger');
        return;
    }
    let users = JSON.parse(localStorage.getItem('Gleam & Gild_users') || '[]');
    const exists = users.some(u => u.email === email || u.username === username);
    if (exists) {
        showAlert('#registerForm', 'Email or username already registered', 'danger');
        return;
    }

    const newUser = { firstName, lastName, username, email, password };
    users.push(newUser);
    localStorage.setItem('Gleam & Gild_users', JSON.stringify(users));
    showAlert('#registerForm', 'Registration successful', 'success');

    setTimeout(() => {
        window.location.href = 'login.html';
    }, 1000);
}

function showAlert(formSelector, message, type) {
    const form = document.querySelector(formSelector);
    if (!form) return;
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} alert-dismissible fade show`;
    alertDiv.setAttribute('role', 'alert');
    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    `;
    form.insertBefore(alertDiv, form.firstChild);

    setTimeout(() => {
        if (alertDiv && alertDiv.parentNode) {
            alertDiv.parentNode.removeChild(alertDiv);
        }
    }, 3000);
}
