
// =====================================
// 1. SELECT ELEMENTS
// =====================================

const container = document.querySelector('.login-container');

const registerBtn = document.querySelector('.register-btn');
const loginBtn = document.querySelector('.login-btn');

const forgotLink = document.querySelector('.login .forgot-link a');
const backLoginBtn = document.querySelector('.back-login-btn');

const stepEmail = document.getElementById('stepEmail');
const stepOTP = document.getElementById('stepOTP');
const stepPassword = document.getElementById('stepPassword');
const stepSuccess = document.getElementById('stepSuccess');

const resetEmail = document.getElementById('resetEmail');
const otpInput = document.getElementById('otpInput');

const newPassword = document.getElementById('newPassword');
const confirmPassword = document.getElementById('confirmPassword');

const message = document.getElementById('resetMessage');
const backLoginArea = document.getElementById('backLoginArea');

let generatedOTP = '';


// =====================================
// 2. SHOW STEP FUNCTION
// =====================================

function showStep(step) {

    stepEmail.style.display = 'none';
    stepOTP.style.display = 'none';
    stepPassword.style.display = 'none';
    stepSuccess.style.display = 'none';

    step.style.display = 'block';

    message.textContent = '';

    backLoginArea.style.display =
        step === stepSuccess ? 'none' : 'block';
}


// =====================================
// 3. REGISTER BUTTON
// =====================================

registerBtn.addEventListener('click', () => {

    container.classList.add('active');
    container.classList.remove('show-forgot');

    showStep(stepEmail);

});


// =====================================
// 4. LOGIN BUTTON
// =====================================

loginBtn.addEventListener('click', () => {

    container.classList.remove('active');
    container.classList.remove('show-forgot');

    showStep(stepEmail);

});


// =====================================
// 5. FORGOT PASSWORD BUTTON
// =====================================

forgotLink.addEventListener('click', (e) => {

    e.preventDefault();

    container.classList.add('show-forgot');
    container.classList.remove('active');

    showStep(stepEmail);

});


// =====================================
// 6. SEND OTP
// =====================================

document.getElementById('sendOtpBtn')
.addEventListener('click', () => {

    const email = resetEmail.value.trim();

    if (email === '') {

        message.style.color = 'red';
        message.textContent = 'សូមបញ្ចូលអ៊ីមែលជាមុនសិន!';

        return;
    }

    if (!resetEmail.checkValidity()) {

        message.style.color = 'red';
        message.textContent = 'សូមបញ្ចូលអ៊ីមែលឱ្យបានត្រឹមត្រូវ!';

        return;
    }

    // Generate Demo OTP
    generatedOTP = '123456';

    otpInput.value = '';

    showStep(stepOTP);

    message.style.color = 'green';
    message.textContent = 'បានបង្កើត OTP សម្រាប់សាកល្បង!';

    console.log('Demo OTP:', generatedOTP);

});


// =====================================
// 7. VERIFY OTP
// =====================================
// =====================================
// 7. VERIFY OTP
// =====================================

document.getElementById('verifyOtpBtn')
.addEventListener('click', () => {

    const otp = otpInput.value.trim();

    if (otp === '') {

        message.style.color = 'red';
        message.textContent = 'សូមបញ្ចូលលេខកូដ OTP!';

        return;
    }

    // User can enter any OTP
    showStep(stepPassword);

});
// =====================================
// 8. RESEND OTP
// =====================================

document.getElementById('resendOtp')
.addEventListener('click', (e) => {

    e.preventDefault();

    generatedOTP = '123456';

    otpInput.value = '';

    message.style.color = 'green';
    message.textContent = 'បានស្នើសុំ OTP ម្ដងទៀតហើយ!';

    console.log('Demo OTP:', generatedOTP);

});


// =====================================
// 9. SET NEW PASSWORD
// =====================================

// document.getElementById('savePasswordBtn')
// .addEventListener('click', () => {

//     const password = newPassword.value;
//     const confirm = confirmPassword.value;

//     if (password === '' || confirm === '') {

//         message.style.color = 'red';
//         message.textContent = 'សូមបំពេញ Password ទាំងពីរ!';

//         return;
//     }

//     if (password.length < 8) {

//         message.style.color = 'red';
//         message.textContent = 'Password ត្រូវមានយ៉ាងតិច 8 តួអក្សរ!';

//         return;
//     }

//     if (password !== confirm) {

//         message.style.color = 'red';
//         message.textContent = 'Password មិនដូចគ្នាទេ!';

//         return;
//     }

//     // Show Success
//     showStep(stepSuccess);

// });

// =====================================
// 9. SET NEW PASSWORD
// =====================================

document.getElementById('savePasswordBtn')
.addEventListener('click', () => {

    const password = newPassword.value.trim();
    const confirm = confirmPassword.value.trim();

    // Check empty
    if (password === '' || confirm === '') {

        message.style.color = 'red';
        message.textContent = 'សូមបំពេញ Password ទាំងពីរ!';

        return;
    }

    // Check password match
    if (password !== confirm) {

        message.style.color = 'red';
        message.textContent = 'Password មិនដូចគ្នាទេ!';

        return;
    }

    // Show Success
    showStep(stepSuccess);

});

// =====================================
// 10. FINISH - BACK TO LOGIN
// =====================================

document.getElementById('finishBtn')
.addEventListener('click', () => {

    container.classList.remove('show-forgot');
    container.classList.remove('active');

    // Clear Inputs
    resetEmail.value = '';
    otpInput.value = '';
    newPassword.value = '';
    confirmPassword.value = '';

    generatedOTP = '';

    showStep(stepEmail);

});


// =====================================
// 11. BACK TO LOGIN LINK
// =====================================

backLoginBtn.addEventListener('click', (e) => {

    e.preventDefault();

    container.classList.remove('show-forgot');
    container.classList.remove('active');

    resetEmail.value = '';
    otpInput.value = '';
    newPassword.value = '';
    confirmPassword.value = '';

    generatedOTP = '';

    showStep(stepEmail);

});


// =====================================
// 12. LOGIN FORM
// =====================================

const loginForm = document.querySelector('.form-box.login form');

loginForm.addEventListener('submit', (e) => {

    e.preventDefault();

    window.location.href = '../home-page.html';

});
