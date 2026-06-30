/**
 * Shared utilities for restaurant pages.
 *
 * Consolidates duplicated cart management, menu rendering,
 * price formatting, and modal logic used across pages.
 */

/* ---- Price Formatting ---- */

function formatPrice(amount) {
    return '$' + amount.toFixed(2);
}

/* ---- Cart Management ---- */

function createCart() {
    let items = [];

    function findItem(id) {
        return items.find(function (i) { return i.id === id; });
    }

    return {
        getItems: function () { return items; },

        addItem: function (menuItem) {
            var existing = findItem(menuItem.id);
            if (existing) {
                existing.quantity++;
            } else {
                items.push(Object.assign({}, menuItem, { quantity: 1 }));
            }
        },

        totalItems: function () {
            return items.reduce(function (sum, item) { return sum + item.quantity; }, 0);
        },

        totalPrice: function () {
            return items.reduce(function (sum, item) { return sum + item.price * item.quantity; }, 0);
        },

        clear: function () {
            items = [];
        }
    };
}

/* ---- Menu Rendering ---- */

function renderMenuCards(containerId, menuItems, onAddToCart) {
    var container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = menuItems.map(function (item) {
        return (
            '<div class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition duration-300">' +
                '<img src="' + item.image + '" alt="' + item.name + '" class="w-full h-48 object-cover">' +
                '<div class="p-4">' +
                    '<h3 class="font-bold text-lg mb-2">' + item.name + '</h3>' +
                    '<div class="flex justify-between items-center">' +
                        '<span class="text-green-600 font-bold">' + formatPrice(item.price) + '</span>' +
                        '<button data-item-id="' + item.id + '" class="add-to-cart-btn bg-green-500 text-white px-3 py-1 rounded-lg hover:bg-green-600 transition duration-300">' +
                            'Add to Cart' +
                        '</button>' +
                    '</div>' +
                '</div>' +
            '</div>'
        );
    }).join('');

    container.addEventListener('click', function (e) {
        var btn = e.target.closest('.add-to-cart-btn');
        if (btn) {
            var id = Number(btn.getAttribute('data-item-id'));
            onAddToCart(id);
        }
    });
}

/* ---- Cart UI Update ---- */

function updateCartUI(cart, countElId, itemsElId, totalElId) {
    var countEl = document.getElementById(countElId);
    var itemsEl = document.getElementById(itemsElId);
    var totalEl = document.getElementById(totalElId);

    if (countEl) countEl.textContent = cart.totalItems();

    if (itemsEl) {
        itemsEl.innerHTML = cart.getItems().map(function (item) {
            return (
                '<div class="flex justify-between items-center">' +
                    '<span>' + item.name + ' x ' + item.quantity + '</span>' +
                    '<span>' + formatPrice(item.price * item.quantity) + '</span>' +
                '</div>'
            );
        }).join('');
    }

    if (totalEl) totalEl.textContent = formatPrice(cart.totalPrice());
}

/* ---- Modal Toggle ---- */

function setupModal(openBtnId, closeBtnId, modalId) {
    var openBtn = document.getElementById(openBtnId);
    var closeBtn = document.getElementById(closeBtnId);
    var modal = document.getElementById(modalId);
    if (!openBtn || !closeBtn || !modal) return;

    openBtn.addEventListener('click', function () {
        modal.classList.remove('hidden');
        var inner = modal.querySelector('div');
        if (inner) inner.classList.remove('scale-95');
    });

    closeBtn.addEventListener('click', function () {
        modal.classList.add('hidden');
        var inner = modal.querySelector('div');
        if (inner) inner.classList.add('scale-95');
    });
}
