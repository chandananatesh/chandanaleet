const {
  getCart,
  clearCart,
  addToCart,
  removeFromCart,
  updateQuantity,
  getCartSummary,
  formatPrice,
} = require('../src/cart');

beforeEach(() => {
  clearCart();
});

describe('addToCart', () => {
  test('adds a valid menu item to the cart', () => {
    const result = addToCart(1);
    expect(result).not.toBeNull();
    expect(result.totalItems).toBe(1);
    expect(result.items).toHaveLength(1);
    expect(result.items[0].name).toBe('Margherita Pizza');
    expect(result.items[0].quantity).toBe(1);
  });

  test('increments quantity when adding the same item twice', () => {
    addToCart(1);
    const result = addToCart(1);
    expect(result.totalItems).toBe(2);
    expect(result.items).toHaveLength(1);
    expect(result.items[0].quantity).toBe(2);
  });

  test('returns null for an invalid item ID', () => {
    const result = addToCart(999);
    expect(result).toBeNull();
    expect(getCart()).toHaveLength(0);
  });

  test('adds multiple different items', () => {
    addToCart(1);
    addToCart(2);
    const result = addToCart(3);
    expect(result.totalItems).toBe(3);
    expect(result.items).toHaveLength(3);
  });
});

describe('removeFromCart', () => {
  test('removes an existing item from the cart', () => {
    addToCart(1);
    addToCart(2);
    const result = removeFromCart(1);
    expect(result.totalItems).toBe(1);
    expect(result.items).toHaveLength(1);
    expect(result.items[0].id).toBe(2);
  });

  test('returns null when removing a non-existent item', () => {
    addToCart(1);
    const result = removeFromCart(999);
    expect(result).toBeNull();
  });

  test('results in empty cart when removing the only item', () => {
    addToCart(1);
    const result = removeFromCart(1);
    expect(result.totalItems).toBe(0);
    expect(result.items).toHaveLength(0);
  });
});

describe('updateQuantity', () => {
  test('updates the quantity of an existing item', () => {
    addToCart(1);
    const result = updateQuantity(1, 5);
    expect(result.totalItems).toBe(5);
    expect(result.items[0].quantity).toBe(5);
  });

  test('removes item when quantity is set to 0', () => {
    addToCart(1);
    const result = updateQuantity(1, 0);
    expect(result.totalItems).toBe(0);
    expect(result.items).toHaveLength(0);
  });

  test('removes item when quantity is negative', () => {
    addToCart(1);
    const result = updateQuantity(1, -1);
    expect(result.totalItems).toBe(0);
    expect(result.items).toHaveLength(0);
  });

  test('returns null for a non-existent item', () => {
    const result = updateQuantity(999, 3);
    expect(result).toBeNull();
  });
});

describe('getCartSummary', () => {
  test('returns zeros for an empty cart', () => {
    const summary = getCartSummary();
    expect(summary.totalItems).toBe(0);
    expect(summary.totalPrice).toBe(0);
    expect(summary.items).toHaveLength(0);
  });

  test('computes correct total price for single item', () => {
    addToCart(1); // Margherita Pizza $12.99
    const summary = getCartSummary();
    expect(summary.totalPrice).toBeCloseTo(12.99);
  });

  test('computes correct total price for multiple items and quantities', () => {
    addToCart(1); // $12.99
    addToCart(1); // $12.99 x2
    addToCart(2); // $8.50
    const summary = getCartSummary();
    expect(summary.totalItems).toBe(3);
    expect(summary.totalPrice).toBeCloseTo(12.99 * 2 + 8.50);
  });

  test('returns a copy of items, not a reference', () => {
    addToCart(1);
    const summary = getCartSummary();
    summary.items.push({ id: 99, name: 'Fake', price: 0, quantity: 1 });
    expect(getCart()).toHaveLength(1);
  });
});

describe('clearCart', () => {
  test('empties the cart', () => {
    addToCart(1);
    addToCart(2);
    clearCart();
    expect(getCart()).toHaveLength(0);
    expect(getCartSummary().totalItems).toBe(0);
  });
});

describe('formatPrice', () => {
  test('formats a whole number', () => {
    expect(formatPrice(10)).toBe('$10.00');
  });

  test('formats a decimal price', () => {
    expect(formatPrice(12.99)).toBe('$12.99');
  });

  test('formats zero', () => {
    expect(formatPrice(0)).toBe('$0.00');
  });

  test('formats a price with many decimals', () => {
    expect(formatPrice(9.999)).toBe('$10.00');
  });
});
