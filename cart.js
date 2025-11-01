// === Select Elements ===
const cartIcon = document.querySelector('#cart-icon');
const cart = document.querySelector('.cart');
const closeCart = document.querySelector('.close-cart');
const cartCount = document.querySelector('#cart-count');
const totalPriceEl = document.querySelector('.total-price');
const payBtn = document.querySelector('#pay-btn');
const changeInfo = document.querySelector('#change-info');
const buyBtn = document.querySelector('.btn-buy');
const paymentInput = document.querySelector('#payment-amount');

let paymentConfirmed = false;

// === Open & Close Cart ===
cartIcon.addEventListener('click', () => cart.classList.add('active'));
closeCart.addEventListener('click', () => cart.classList.remove('active'));

// === Add to Cart ===
const addToCartButtons = document.querySelectorAll('.add-cart');
const cartContent = document.querySelector('.cart-content');

addToCartButtons.forEach(button => {
  button.addEventListener('click', e => {
    const productBox = e.target.closest('.product-box');
    addToCart(productBox);
  });
});

function addToCart(productBox) {
  const imgSrc = productBox.querySelector('img').src;
  const title = productBox.querySelector('.product-title').textContent;
  const price = productBox.querySelector('.price').textContent;

  // Check if item already exists
  const existingTitles = cartContent.querySelectorAll('.Cart-product-title');
  for (let t of existingTitles) {
    if (t.textContent === title) {
      alert('This item is already in your cart.');
      return;
    }
  }

  const cartBox = document.createElement('div');
  cartBox.classList.add('cart-box');
  cartBox.innerHTML = `
    <img src="${imgSrc}" class="cart-image">
    <div class="detail-box">
      <h2 class="Cart-product-title">${title}</h2>
      <span class="cart-price">${price}</span>
      <div class="cart-quantity">
        <button class="decrement">-</button>
        <span class="number">1</span>
        <button class="increment">+</button>
      </div>
    </div>
    <i class="fas fa-trash cart-remove"></i>
  `;

  cartContent.appendChild(cartBox);

  cartBox.querySelector('.cart-remove').addEventListener('click', () => {
    cartBox.remove();
    updateTotal();
  });

  cartBox.querySelector('.cart-quantity').addEventListener('click', e => {
    const num = cartBox.querySelector('.number');
    let quantity = parseInt(num.textContent);

    if (e.target.classList.contains('increment')) quantity++;
    if (e.target.classList.contains('decrement')) {
      if (quantity > 1) quantity--;
      else cartBox.remove();
    }

    num.textContent = quantity;
    updateTotal();
  });

  updateTotal();
}

// === Update Totals ===
function updateTotal() {
  let total = 0;
  const cartBoxes = document.querySelectorAll('.cart-box');

  cartBoxes.forEach(box => {
    const price = parseFloat(box.querySelector('.cart-price').textContent.replace('$', ''));
    const quantity = parseInt(box.querySelector('.number').textContent);
    total += price * quantity;
  });

  totalPriceEl.textContent = `$${total.toFixed(2)}`;
  updateCartCount();
  paymentConfirmed = false;
  changeInfo.textContent = '';
}

// === Update Cart Count ===
function updateCartCount() {
  const count = [...document.querySelectorAll('.number')].reduce((sum, el) => sum + parseInt(el.textContent), 0);
  cartCount.textContent = count;
}

// === Payment Confirmation ===
payBtn.addEventListener('click', () => {
  const total = parseFloat(totalPriceEl.textContent.replace('$', ''));
  const payment = parseFloat(paymentInput.value);

  if (isNaN(payment) || payment <= 0) {
    alert('Please enter a valid payment amount.');
    return;
  }
  if (payment < total) {
    alert('Insufficient payment. Please add more money.');
    return;
  }
  const change = payment - total;
  changeInfo.textContent = `✅ Payment confirmed! Change: $${change.toFixed(2)}`;
  paymentConfirmed = true;
});
// === Checkout ===
buyBtn.addEventListener('click', () => {
  const total = parseFloat(totalPriceEl.textContent.replace('$', ''));
  const items = document.querySelectorAll('.cart-box');

  if (items.length === 0) {
    alert('Your cart is empty!');
    return;
  }
  if (!paymentConfirmed) {
    alert('Please confirm your payment first.');
    return;
  }
  alert(`✅ Checkout successful!\nTotal Paid: $${total}\nThank you for shopping!`);
  cartContent.innerHTML = '';
  updateTotal();
  paymentInput.value = '';
  changeInfo.textContent = '';
  cart.classList.remove('active');
});
