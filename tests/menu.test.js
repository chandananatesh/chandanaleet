const {
  menuItems,
  findMenuItem,
  getMenuItemCount,
  renderMenuHTML,
} = require('../src/menu');

describe('menuItems data', () => {
  test('contains exactly 6 items', () => {
    expect(menuItems).toHaveLength(6);
  });

  test('every item has required fields', () => {
    menuItems.forEach(item => {
      expect(item).toHaveProperty('id');
      expect(item).toHaveProperty('name');
      expect(item).toHaveProperty('price');
      expect(item).toHaveProperty('image');
      expect(typeof item.id).toBe('number');
      expect(typeof item.name).toBe('string');
      expect(typeof item.price).toBe('number');
      expect(typeof item.image).toBe('string');
    });
  });

  test('all item IDs are unique', () => {
    const ids = menuItems.map(i => i.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  test('all prices are positive', () => {
    menuItems.forEach(item => {
      expect(item.price).toBeGreaterThan(0);
    });
  });

  test('no item has an empty name', () => {
    menuItems.forEach(item => {
      expect(item.name.trim().length).toBeGreaterThan(0);
    });
  });
});

describe('findMenuItem', () => {
  test('returns the correct item by ID', () => {
    const item = findMenuItem(1);
    expect(item).not.toBeNull();
    expect(item.name).toBe('Margherita Pizza');
  });

  test('returns null for a non-existent ID', () => {
    expect(findMenuItem(100)).toBeNull();
  });

  test('returns null for undefined', () => {
    expect(findMenuItem(undefined)).toBeNull();
  });

  test('returns null for negative ID', () => {
    expect(findMenuItem(-1)).toBeNull();
  });
});

describe('getMenuItemCount', () => {
  test('returns the correct count', () => {
    expect(getMenuItemCount()).toBe(6);
  });
});

describe('renderMenuHTML', () => {
  test('produces HTML containing each item name', () => {
    const html = renderMenuHTML(menuItems);
    menuItems.forEach(item => {
      expect(html).toContain(item.name);
    });
  });

  test('produces HTML containing formatted prices', () => {
    const html = renderMenuHTML(menuItems);
    menuItems.forEach(item => {
      expect(html).toContain(`$${item.price.toFixed(2)}`);
    });
  });

  test('produces HTML with addToCart buttons for each item', () => {
    const html = renderMenuHTML(menuItems);
    menuItems.forEach(item => {
      expect(html).toContain(`addToCart(${item.id})`);
    });
  });

  test('returns empty string for an empty array', () => {
    expect(renderMenuHTML([])).toBe('');
  });

  test('renders a single item correctly', () => {
    const items = [{ id: 99, name: 'Test Dish', price: 5.0, image: 'test.jpg' }];
    const html = renderMenuHTML(items);
    expect(html).toContain('Test Dish');
    expect(html).toContain('$5.00');
    expect(html).toContain('addToCart(99)');
    expect(html).toContain('test.jpg');
  });
});
