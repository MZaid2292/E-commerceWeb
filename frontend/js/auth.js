// Authentication page logic
document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('loginForm');
  const signupForm = document.getElementById('signupForm');

  if (loginForm) {
    loginForm.addEventListener('submit', handleLogin);
  }

  if (signupForm) {
    signupForm.addEventListener('submit', handleSignup);
  }

  // Redirect if already logged in
  if (localStorage.getItem('token')) {
    window.location.href = 'index.html';
  }
});

async function handleLogin(e) {
  e.preventDefault();

  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  const errorMsg = document.getElementById('errorMessage');
  const successMsg = document.getElementById('successMessage');

  // Clear messages
  errorMsg.classList.add('hidden');
  successMsg.classList.add('hidden');

  try {
    const response = await authAPI.login(email, password);

    // Store token and user data
    localStorage.setItem('token', response.token);
    localStorage.setItem('user', JSON.stringify(response.user));

    // Show success message
    successMsg.textContent = 'Login successful! Redirecting...';
    successMsg.classList.remove('hidden');

    // Redirect after 1 second
    setTimeout(() => {
      window.location.href = 'index.html';
    }, 1000);
  } catch (error) {
    errorMsg.textContent = error.message;
    errorMsg.classList.remove('hidden');
  }
}

async function handleSignup(e) {
  e.preventDefault();

  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  const confirmPassword = document.getElementById('confirmPassword').value;
  const errorMsg = document.getElementById('errorMessage');
  const successMsg = document.getElementById('successMessage');

  // Clear messages
  errorMsg.classList.add('hidden');
  successMsg.classList.add('hidden');

  // Validate passwords match
  if (password !== confirmPassword) {
    errorMsg.textContent = 'Passwords do not match!';
    errorMsg.classList.remove('hidden');
    return;
  }

  // Validate password length
  if (password.length < 6) {
    errorMsg.textContent = 'Password must be at least 6 characters!';
    errorMsg.classList.remove('hidden');
    return;
  }

  try {
    const response = await authAPI.signup(name, email, password);

    // Store token and user data
    localStorage.setItem('token', response.token);
    localStorage.setItem('user', JSON.stringify(response.user));

    // Show success message
    successMsg.textContent = 'Account created successfully! Redirecting...';
    successMsg.classList.remove('hidden');

    // Redirect after 1 second
    setTimeout(() => {
      window.location.href = 'index.html';
    }, 1000);
  } catch (error) {
    errorMsg.textContent = error.message;
    errorMsg.classList.remove('hidden');
  }
}
