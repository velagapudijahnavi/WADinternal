// Utility functions for validation
function validateEmail(email) {
  const re = /^[^@]+@[^@]+\.[^@]+$/;
  return email && re.test(email);
}

function validatePassword(password) {
  return password && password.length >= 6;
}

function validateName(name) {
  return name && name.trim().length >= 2;
}

function validateConfirmPassword(password, confirm) {
  return password === confirm;
}

// Show error or success
function showError(input, msg, errorEl) {
  input.classList.add('error');
  input.classList.remove('success');
  errorEl.textContent = msg;
}

function showSuccess(input, errorEl) {
  input.classList.add('success');
  input.classList.remove('error');
  errorEl.textContent = '';
}

function validateField(inputId, errorId, validator, errorMsg, event) {
  const input = document.getElementById(inputId);
  const errorEl = document.getElementById(errorId);
  const value = input.value;

  if (!validator(value)) {
    showError(input, errorMsg, errorEl);
  } else {
    showSuccess(input, errorEl);
  }
}

// Form submit handlers
function setupLoginForm() {
  const form = document.getElementById('login-form');
  form.addEventListener('submit', (e) => {
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    if (!validateEmail(email)) {
      e.preventDefault();
      showError(document.getElementById('login-email'), 'Please enter a valid email.', document.getElementById('login-email-error'));
      return false;
    }
    if (!validatePassword(password)) {
      e.preventDefault();
      showError(document.getElementById('login-password'), 'Password must be at least 6 characters.', document.getElementById('login-password-error'));
      return false;
    }
    alert('Login form submitted!'); // Placeholder for success
  });
}

function setupRegisterForm() {
  const form = document.getElementById('register-form');
  form.addEventListener('submit', (e) => {
    const name = document.getElementById('reg-name').value;
    const email = document.getElementById('reg-email').value;
    const password = document.getElementById('reg-password').value;
    const confirm = document.getElementById('reg-confirm-password').value;

    let isValid = true;

    if (!validateName(name)) {
      showError(document.getElementById('reg-name'), 'Name must be at least 2 characters.', document.getElementById('reg-name-error'));
      isValid = false;
    }
    if (!validateEmail(email)) {
      showError(document.getElementById('reg-email'), 'Please enter a valid email.', document.getElementById('reg-email-error'));
      isValid = false;
    }
    if (!validatePassword(password)) {
      showError(document.getElementById('reg-password'), 'Password must be at least 6 characters.', document.getElementById('reg-password-error'));
      isValid = false;
    }
    if (!validateConfirmPassword(password, confirm)) {
      showError(document.getElementById('reg-confirm-password'), 'Passwords do not match.', document.getElementById('reg-confirm-password-error'));
      isValid = false;
    }

    if (!isValid) {
      e.preventDefault();
    } else {
      alert('Registration form submitted!'); // Placeholder
    }
  });
}

// Real-time validation
function setupRealTimeValidation() {
  // Login
  document.getElementById('login-email').addEventListener('input', () => validateField('login-email', 'login-email-error', validateEmail, 'Invalid email format.', 'input'));
  document.getElementById('login-password').addEventListener('input', () => validateField('login-password', 'login-password-error', validatePassword, 'Password too short.', 'input'));

  // Register
  document.getElementById('reg-name').addEventListener('input', () => validateField('reg-name', 'reg-name-error', validateName, 'Name too short.', 'input'));
  document.getElementById('reg-email').addEventListener('input', () => validateField('reg-email', 'reg-email-error', validateEmail, 'Invalid email format.', 'input'));
  document.getElementById('reg-password').addEventListener('input', () => validateField('reg-password', 'reg-password-error', validatePassword, 'Password too short.', 'input'));
  document.getElementById('reg-confirm-password').addEventListener('input', (e) => {
    const pwd = document.getElementById('reg-password').value;
    const confirm = e.target.value;
    if (!validateConfirmPassword(pwd, confirm)) {
      showError(e.target, 'Passwords do not match.', document.getElementById('reg-confirm-password-error'));
    } else {
      showSuccess(e.target, document.getElementById('reg-confirm-password-error'));
    }
  });
}

// Toggle forms
function setupToggle() {
  document.getElementById('toggle-login').addEventListener('click', () => {
    document.getElementById('login-form').classList.add('active');
    document.getElementById('register-form').classList.remove('active');
  });

  document.getElementById('toggle-register').addEventListener('click', () => {
    document.getElementById('register-form').classList.add('active');
    document.getElementById('login-form').classList.remove('active');
  });
}

// Shopping Cart Data and Logic
const products = [
  { id: 1, name: 'Laptop', price: 999.99, image: 'https://via.placeholder.com/100?text=Laptop' },
  { id: 2, name: 'Phone', price: 699.99, image: 'https://via.placeholder.com/100?text=Phone' },
  { id: 3, name: 'Headphones', price: 199.99, image: 'https://via.placeholder.com/100?text=Headphones' },
  { id: 4, name: 'Tablet', price: 499.99, image: 'https://via.placeholder.com/100?text=Tablet' }
];

let currentUser = null;
let cart = [];

// localStorage helpers
function getUser() {
  return localStorage.getItem('currentUser');
}

function setUser(user) {
  localStorage.setItem('currentUser', user);
}

function getCart(userEmail) {
  return JSON.parse(localStorage.getItem(`cart_${userEmail}`)) || [];
}

function setCart(userEmail, cartData) {
  localStorage.setItem(`cart_${userEmail}`, JSON.stringify(cartData));
}

// Cart functions
function displayProducts() {
  const grid = document.getElementById('products-grid');
  grid.innerHTML = products.map(product => `
    <div class="product">
      <img src="${product.image}" alt="${product.name}">
      <h3>${product.name}</h3>
      <div class="product-price">$${product.price.toFixed(2)}</div>
      <button class="add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
    </div>
  `).join('');
}

function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  updateCart();
}

function updateCart() {
  const itemsEl = document.getElementById('cart-items');
  const totalEl = document.getElementById('cart-total');
  itemsEl.innerHTML = cart.map(item => `
    <li class="cart-item">
      <span class="cart-item-name">${item.name} ($${item.price.toFixed(2)})</span>
      <div class="cart-item-controls">
        <button class="quantity-btn" onclick="changeQuantity(${item.id}, -1)">-</button>
        <span>${item.quantity}</span>
        <button class="quantity-btn" onclick="changeQuantity(${item.id}, 1)">+</button>
        <button class="remove-btn" onclick="removeItem(${item.id})">Remove</button>
      </div>
    </li>
  `).join('');

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  totalEl.textContent = total.toFixed(2);
  setCart(currentUser.email, cart);
}

function changeQuantity(productId, delta) {
  const item = cart.find(item => item.id === productId);
  if (item) {
    item.quantity += delta;
    if (item.quantity <= 0) {
      removeItem(productId);
    } else {
      updateCart();
    }
  }
}

function removeItem(productId) {
  cart = cart.filter(item => item.id !== productId);
  updateCart();
}

function clearCart() {
  cart = [];
  updateCart();
}

// Auth integration - modify success handlers
function showCart() {
  document.getElementById('form-container').style.display = 'none';
  document.getElementById('cart-container').style.display = 'block';
  document.getElementById('logout-btn').style.display = 'inline-block';
  displayProducts();
  cart = getCart(currentUser.email);
  updateCart();
}

function showForms() {
  document.getElementById('form-container').style.display = 'block';
  document.getElementById('cart-container').style.display = 'none';
  document.getElementById('logout-btn').style.display = 'none';
}

// Override form success (replace alert)
const originalLoginSuccess = () => {
  currentUser = { email: document.getElementById('login-email').value };
  setUser(currentUser.email);
  showCart();
};

const originalRegisterSuccess = () => {
  currentUser = { 
    name: document.getElementById('reg-name').value, 
    email: document.getElementById('reg-email').value 
  };
  setUser(currentUser.email);
  showCart();
};

// Update form setups to use new success (will replace in DOMContentLoaded)
function setupLoginFormUpdated() {
  const form = document.getElementById('login-form');
  form.addEventListener('submit', (e) => {
    // Existing validation code here, but on success call originalLoginSuccess()
    // For simplicity, assume validation passes if no preventDefault
    if (form.checkValidity()) { // HTML5 + our validation
      e.preventDefault();
      originalLoginSuccess();
    }
  });
}

function setupRegisterFormUpdated() {
  const form = document.getElementById('register-form');
  form.addEventListener('submit', (e) => {
    if (form.checkValidity()) {
      e.preventDefault();
      originalRegisterSuccess();
    }
  });
}

// Logout
function logout() {
  localStorage.removeItem('currentUser');
  cart = [];
  currentUser = null;
  showForms();
  document.getElementById('login-form').classList.add('active');
  document.getElementById('register-form').classList.remove('active');
}

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', () => {
  setupLoginFormUpdated();
  setupRegisterFormUpdated();
  setupRealTimeValidation();
  setupToggle();

  // Check if already logged in
  const userEmail = getUser();
  if (userEmail) {
    currentUser = { email: userEmail };
    showCart();
  }

  // Event listeners for cart
  document.getElementById('logout-btn').addEventListener('click', logout);
  document.getElementById('clear-cart').addEventListener('click', clearCart);
});

