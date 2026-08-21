// Get form and input elements
const form = document.querySelector('.login-content');

const email = document.querySelector('#email');
const password = document.querySelector('#password');


// Error message elements

const emailError = document.querySelector('#emailError');
const passwordError = document.querySelector('#passwordError');


// Validation functions


function validateEmail() {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email.value.trim())) {
    emailError.style.display = 'block';
    return false;
  }
  emailError.style.display = 'none';
  return true;
}

function validatePassword() {
  if (password.value.length < 6) {
    passwordError.style.display = 'block';
    return false;
  }
  passwordError.style.display = 'none';
  return true;
}


// Real-time validation as the user types/interacts

email.addEventListener('input', validateEmail);
password.addEventListener('input', validatePassword);


// Form submit event
form.addEventListener('submit', function (e) {
  e.preventDefault(); // stop the page from reloading



  const isValid =
   
    validateEmail() &&
    validatePassword();

  

  if (isValid) {
    alert('Form submitted successfully!');
    form.reset();
  } else {
    alert('Please fill in the details correctly');
  }
});