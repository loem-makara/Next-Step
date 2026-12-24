
// =====================================
// 1. SELECT ELEMENTS
// =====================================

const container = document.querySelector('.login-container');

const registerBtn = document.querySelector('.register-btn');
const loginBtn = document.querySelector('.login-btn');

const registerForm = document.getElementById('registerForm');
const loginForm = document.getElementById('loginForm');


// =====================================
// 2. TOGGLE REGISTER FORM
// =====================================

registerBtn.addEventListener('click', function() {

    container.classList.add('active');

});


// =====================================
// 3. TOGGLE LOGIN FORM
// =====================================

loginBtn.addEventListener('click', function() {

    container.classList.remove('active');

});


// =====================================
// 4. REGISTER FORM
// =====================================

registerForm.addEventListener('submit', function(e) {

    e.preventDefault();

    // Get Register Values
    const name = document.getElementById('registerName').value.trim();
    const email = document.getElementById('registerEmail').value.trim();
    const password = document.getElementById('registerPassword').value;

    // Get Saved Users
    const users = JSON.parse(localStorage.getItem('users')) || [];

    // Check Email Already Exists
    const emailExists = users.some(user => user.email === email);

    if (emailExists) {

        alert('អ៊ីមែលនេះមានគណនីរួចហើយ!');
        return;

    }

    // Create New User
    const newUser = {
        name: name,
        email: email,
        password: password
    };

    // Save User
    users.push(newUser);

    localStorage.setItem('users', JSON.stringify(users));

    alert('ចុះឈ្មោះបានជោគជ័យ! សូមចូលគណនី។');

    // Reset Register Form
    registerForm.reset();

    // Auto Fill Login Email
    document.getElementById('loginEmail').value = email;

    // Clear Login Password
    document.getElementById('loginPassword').value = '';

    // GO BACK TO LOGIN FORM
    container.classList.remove('active');

});


// =====================================
// 5. LOGIN FORM
// =====================================

loginForm.addEventListener('submit', function(e) {

    e.preventDefault();

    // Get Login Values
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;

    // Get Saved Users
    const users = JSON.parse(localStorage.getItem('users')) || [];

    // Check User
    const currentUser = users.find(user =>
        user.email === email && user.password === password
    );

    if (currentUser) {

        alert('សូមស្វាគមន៍ ' + currentUser.name + '!');

        // Go To Home Page
        window.location.href = '../home-page.html';

    } else {

        alert('អ៊ីមែល ឬពាក្យសម្ងាត់មិនត្រឹមត្រូវ!');

    }

});


// =====================================
// 6. FORGOT PASSWORD BACK TO LOGIN
// =====================================

const backLoginBtn = document.querySelector('.back-login-btn');

if (backLoginBtn) {

    backLoginBtn.addEventListener('click', function(e) {

        e.preventDefault();

        container.classList.remove('active');

    });

}
