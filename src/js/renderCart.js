import { cart, updateCart } from './cart.js';

export function renderTheData() {
    const jsTotalAndSp = document.querySelector('.JsTotalAndSp');
    const jsCartItems = document.querySelector('.jsCartItems');
    
    if (!jsCartItems || !jsTotalAndSp) {
        return;
    }

    let totalPrice = 0;
    for (const id in cart) {
        totalPrice += cart[id].price * cart[id].quantity;
    }
    
    const cartKeys = Object.keys(cart);
    
    if (cartKeys.length === 0) {
        jsCartItems.innerHTML = `<div class="text-center py-8 text-gray-500">Your cart is empty</div>`;
        jsTotalAndSp.innerHTML = `
            <span class="text-gray-700">Subtotal: ₱0.00</span>
            <span id="cart-subtotal" class="font-semibold text-gray-900">Shipping fee: ₱0.00</span>
        `;
        return;
    }

    let html = '';
    cartKeys.forEach((key) => {
        const item = cart[key];
        html += `
            <div class="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                <img src="${item.image}" alt="${item.name}" class="w-20 h-20 object-cover rounded-md">
                <div class="flex-1">
                    <div class="font-semibold text-gray-800">${item.name}</div>
                    <div class="mt-2 text-gray-700">₱${item.price.toFixed(2)}</div>
                    <div class="text-gray-500 text-sm flex items-center gap-2">
                        <button class="bg-gray-200 px-2 py-1 rounded minusBtn" data-id="${item.id}">-</button>
                        Quantity: <span class="js-qty-value" data-id="${item.id}">${item.quantity}</span>
                        <button class="bg-gray-200 px-2 py-1 rounded addBtn" data-id="${item.id}">+</button>
                    </div>
                </div>
                <div class="flex flex-col items-end gap-2">
                    <button class="text-red-500 hover:underline text-sm js-remove-btn" data-id="${item.id}">Remove</button>
                </div>
            </div>
        `;
    });

    jsTotalAndSp.innerHTML = `
        <span class="text-gray-700">Subtotal: ₱${totalPrice.toFixed(2)}</span>
        <span id="cart-subtotal" class="font-semibold text-gray-900">Shipping fee: ₱100.00</span>
    `;
    
    jsCartItems.innerHTML = html;
    
    // Add event listeners for quantity increase
    document.querySelectorAll('.addBtn').forEach((btn) => {
        btn.onclick = (e) => {
            e.preventDefault();
            const id = btn.getAttribute('data-id');
            if (cart[id]) {
                cart[id].quantity += 1;
                updateCart();
                renderTheData();
            }
        };
    });

    // Add event listeners for quantity decrease
    document.querySelectorAll('.minusBtn').forEach((btn) => {
        btn.onclick = (e) => {
            e.preventDefault();
            const id = btn.getAttribute('data-id');
            if (cart[id] && cart[id].quantity > 1) {
                cart[id].quantity -= 1;
                updateCart();
                renderTheData();
            }
        };
    });

    // Add event listeners for remove buttons
    document.querySelectorAll('.js-remove-btn').forEach((btn) => {
        btn.onclick = (e) => {
            e.preventDefault();
            const id = btn.getAttribute('data-id');
            if (cart[id]) {
                delete cart[id];
                updateCart();
                renderTheData();
            }
        };
    });
}