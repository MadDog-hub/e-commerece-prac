import { cart } from './cart.js';

export function renderCheckout() {
    let totalPrice = 0;
    for (const id in cart) {
        totalPrice += cart[id].price * cart[id].quantity;
    }

    const discountLabel = document.querySelector('.discount');
    const jsCheckOutTotal = document.querySelector('.jsCheckOutTotal');

    let discount = 0;
    let discountText = 'No discount';

    if (totalPrice >= 1000) {
        discount = 0.25;
        discountText = '25% discount';
    } else if (totalPrice >= 500) {
        discount = 0.10;
        discountText = '10% discount';
    }

    if (discountLabel) {
        discountLabel.textContent = discountText;
    }

    if (jsCheckOutTotal) {
        const discountedPrice = totalPrice - totalPrice * discount;
        jsCheckOutTotal.textContent = `₱${discountedPrice.toFixed(2)}`;
    }
}

       