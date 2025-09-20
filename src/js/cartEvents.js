import { cart, updateCart } from './cart.js';
import { renderTheData } from './renderCart.js';

export function addToCart() {
  const buttons = document.querySelectorAll('.js-add-btn');
  if (!buttons.length) return;

  buttons.forEach(button => {
    button.addEventListener("click", () => {
      const product = button.closest('.js-product');
      const id = product.getAttribute("data-id");
      const name = product.querySelector('.js-name').textContent;
      const image = product.querySelector('.js-img').getAttribute("src");
      const price = +product.querySelector('.js-price').textContent;

      if (cart[id]) {
        cart[id].quantity += 1;
      } else {
        cart[id] = { id, name, price, image, quantity: 1 };
      }

      updateCart();
      renderTheData();
    });
  });
}
