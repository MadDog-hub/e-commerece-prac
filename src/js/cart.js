export let cart = {};

if (localStorage.getItem('cart')) {
  cart = JSON.parse(localStorage.getItem('cart'));
}

export function updateCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
  console.log('Cart updated:', cart);
}

export function totalPrice() {
  let total = 0;
  for (const id in cart) {
    total += cart[id].price * cart[id].quantity;
  }
  return total;
}
