const emailForm = document.getElementById('emailForm');
const passwordForm = document.getElementById('passwordForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const chosenEmail = document.getElementById('chosenEmail');
const toast = document.getElementById('toast');
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

emailForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const value = emailInput.value.trim();
  if (!value) return;
  chosenEmail.textContent = value;
  emailForm.classList.add('hidden');
  passwordForm.classList.remove('hidden');
  passwordInput.focus();
});

document.getElementById('changeEmail').addEventListener('click', () => {
  passwordForm.classList.add('hidden');
  emailForm.classList.remove('hidden');
  passwordInput.value = '';
  emailInput.focus();
});

passwordForm.addEventListener('submit', (event) => {
  event.preventDefault();
  // Demo only: do not read, store, transmit, or log the password.
  passwordInput.value = '';
  showToast('');
});

['forgotEmail', 'forgotPassword', 'signUp', 'signUp2'].forEach((id) => {
  document.getElementById(id).addEventListener('click', (event) => {
    event.preventDefault();
    showToast('Front-end demo. Connect your own secure account flow here.');
  });
});
