document.addEventListener('DOMContentLoaded', function() { 
   const user = JSON.parse(localStorage.getItem('Gleam & Gild_user') || '{}');
if (user && user.username) {

        window.location.href = 'index.html';
        return;
    }

    const loginForm = document.querySelector('#loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleLogin();
        });
    }
});

function handleLogin() {
    const userEl = document.querySelector('#loginUsername');
    const passEl = document.querySelector('#loginPassword');
    const username = userEl ? userEl.value.trim() : '';
    const password = passEl ? passEl.value.trim() : '';

    if (!username || !password) {
        showAlert('#loginForm', 'Please fill in all fields', 'warning');
        return;
    }

    const users = JSON.parse(localStorage.getItem('Gleam & Gild_users') || '[]');
    const user = users.find(u => u.username === username && u.password === password);

    if (user) {
        localStorage.setItem('Gleam & Gild_user', JSON.stringify(user));
        localStorage.setItem('username', user.username);
showAlert('#loginForm', `Welcome <strong>${user.username}</strong>, you're now in.`, 'success');
        window.location.href = 'index.html';
    } else {
        showAlert('#loginForm', 'Invalid username or password', 'danger');
    }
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
