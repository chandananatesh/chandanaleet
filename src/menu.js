const menuItems = [
  { id: 1, name: 'Margherita Pizza', price: 12.99, image: 'https://ca.ooni.com/cdn/shop/articles/20220211142645-margherita-9920.jpg' },
  { id: 2, name: 'Caesar Salad', price: 8.50, image: 'https://cdn.loveandlemons.com/wp-content/uploads/2024/12/caesar-salad.jpg' },
  { id: 3, name: 'Grilled Salmon', price: 18.99, image: 'https://example.com/salmon.jpg' },
  { id: 4, name: 'Vegetarian Pasta', price: 14.50, image: 'https://example.com/pasta.jpg' },
  { id: 5, name: 'Chicken Burger', price: 11.99, image: 'https://example.com/burger.jpg' },
  { id: 6, name: 'Chocolate Brownie', price: 6.99, image: 'https://example.com/brownie.jpg' },
];

function findMenuItem(itemId) {
  return menuItems.find(i => i.id === itemId) || null;
}

function getMenuItemCount() {
  return menuItems.length;
}

function renderMenuHTML(items) {
  return items
    .map(
      item => `
      <div class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition duration-300">
        <img src="${item.image}" alt="${item.name}" class="w-full h-48 object-cover">
        <div class="p-4">
          <h3 class="font-bold text-lg mb-2">${item.name}</h3>
          <div class="flex justify-between items-center">
            <span class="text-green-600 font-bold">$${item.price.toFixed(2)}</span>
            <button onclick="addToCart(${item.id})" class="bg-green-500 text-white px-3 py-1 rounded-lg hover:bg-green-600 transition duration-300">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    `
    )
    .join('');
}

module.exports = { menuItems, findMenuItem, getMenuItemCount, renderMenuHTML };
