const { findMenuItem } = require('./menu');

let cart = [];

function getCart() {
  return cart;
}

function clearCart() {
  cart = [];
}

function addToCart(itemId) {
  const item = findMenuItem(itemId);
  if (!item) {
    return null;
  }

  const existingItem = cart.find(i => i.id === itemId);
  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({ ...item, quantity: 1 });
  }

  return getCartSummary();
}

function removeFromCart(itemId) {
  const index = cart.findIndex(i => i.id === itemId);
  if (index === -1) {
    return null;
  }
  cart.splice(index, 1);
  return getCartSummary();
}

function updateQuantity(itemId, quantity) {
  const item = cart.find(i => i.id === itemId);
  if (!item) {
    return null;
  }
  if (quantity <= 0) {
    return removeFromCart(itemId);
  }
  item.quantity = quantity;
  return getCartSummary();
}

function getCartSummary() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  return { totalItems, totalPrice, items: [...cart] };
}

function formatPrice(amount) {
  return `$${amount.toFixed(2)}`;
}

module.exports = {
  getCart,
  clearCart,
  addToCart,
  removeFromCart,
  updateQuantity,
  getCartSummary,
  formatPrice,
};
