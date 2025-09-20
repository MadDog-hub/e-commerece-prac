import { loginForm } from './loginPage.js';
import { addToCart } from './cartEvents.js';
import { renderTheData } from './renderCart.js';
import { renderCheckout } from './checkout.js';



window.addEventListener('load', () => {
  console.log('DOM fully loaded');

  const loginFormContainer = document.getElementById('loginForm');
  const signupFormContainer = document.getElementById('signupForm');

  if (loginFormContainer) {
    loginForm();
  }

  addToCart();
  renderTheData();
  renderCheckout();
});
