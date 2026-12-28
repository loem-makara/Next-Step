
// =====================================
// 1. SELECT ELEMENTS
// =====================================

const container = document.querySelector('.login-container');

const registerBtn = document.querySelector('.register-btn');
const loginBtn = document.querySelector('.login-btn');

const registerForm = document.getElementById('registerForm');
const registerName = document.getElementById('registerName');
const registerEmail = document.getElementById('registerEmail');
const registerPassword = document.getElementById('registerPassword');

const loginForm = document.getElementById('loginForm');
const loginEmail = document.getElementById('loginEmail');
const loginPassword = document.getElementById('loginPassword');

// =====================================
// 2. SHOW REGISTER FIRST
// =====================================

container.classList.remove('active');

let users = JSON.parse(localStorage.getItem('users')) || [];

// =====================================
// 3. SWITCH FORM
// =====================================

registerBtn.addEventListener('click', function () {
    container.classList.remove('active');
});

loginBtn.addEventListener('click', function () {
    container.classList.add('active');
});

// =====================================
// 4. REGISTER
// =====================================

registerForm.addEventListener('submit', function (e) {

    e.preventDefault();

    const name = registerName.value.trim();
    const email = registerEmail.value.trim().toLowerCase();
    const password = registerPassword.value;

    if (!name || !email || !password) {
        alert('Please fill in all fields!');
        return;
    }

    users = JSON.parse(localStorage.getItem('users')) || [];

    const existingUser = users.find(user => user.email === email);

    if (existingUser) {
        alert('This email is already registered!');
        return;
    }

    const newUser = {
        name: name,
        email: email,
        password: password
    };

    users.push(newUser);

    localStorage.setItem('users', JSON.stringify(users));

    alert('Registration successful! Please Login.');

    // Fill Login Email
    loginEmail.value = email;
    loginPassword.value = '';

    // Clear Register Form
    registerForm.reset();

    // ប្ដូរទៅ Login Form
    container.classList.add('active');

});

// =====================================
// 5. LOGIN
// =====================================

loginForm.addEventListener('submit', function (e) {

    e.preventDefault();

    const email = loginEmail.value.trim().toLowerCase();
    const password = loginPassword.value;

    users = JSON.parse(localStorage.getItem('users')) || [];

    const currentUser = users.find(user =>
        user.email === email && user.password === password
    );

    if (currentUser) {

        localStorage.setItem('currentUser', JSON.stringify({
            name: currentUser.name,
            email: currentUser.email
        }));

        alert('Login successful! Welcome ' + currentUser.name);

        // Go to Home Page
        window.location.href = '../home-page.html';

    } else {

        alert('Email or Password is incorrect!');

    }

});
