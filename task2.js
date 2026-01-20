const form = document.getElementById('myForm');
const success = document.getElementById('success');

form.addEventListener('submit', function (e) {
  e.preventDefault();

  let valid = true;
  success.innerText = '';

  const name = document.getElementById('name');
  const email = document.getElementById('email');
  const phone = document.getElementById('phone');
  const password = document.getElementById('password');

  clearErrors();

  if (name.value.trim() === '') {
    setError(name, 'Name is required');
    valid = false;
  }

  if (!email.value.includes('@')) {
    setError(email, 'Enter valid email');
    valid = false;
  }

  if (phone.value.length !== 10) {
    setError(phone, 'Phone must be 10 digits');
    valid = false;
  }

  if (password.value.length < 6) {
    setError(password, 'Minimum 6 characters');
    valid = false;
  }

  if (valid) {
    success.innerText = 'Form submitted successfully!';
    form.reset();
  }
});

function setError(input, message) {
  input.nextElementSibling.innerText = message;
}

function clearErrors() {
  document.querySelectorAll('.error').forEach((e) => (e.innerText = ''));
}
