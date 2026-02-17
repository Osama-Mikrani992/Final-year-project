// Cuisine data with varieties
const cuisineData = {
    Pizza: {
        name: "Pizza",
        description: "Delicious Italian Pizzas with authentic flavors",
        icon: "🍕",
        varieties: [
            {
                id: "pizza_1",
                name: "Margherita Pizza",
                description: "Classic pizza with tomato, mozzarella, and basil",
                price: 299,
                image: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=400"
            },
            {
                id: "pizza_2",
                name: "Pepperoni Pizza",
                description: "Loaded with pepperoni and melted cheese",
                price: 349,
                image: "https://images.unsplash.com/photo-1628840042765-356cda07f4ee?w=400"
            },
            {
                id: "pizza_3",
                name: "Vegetarian Pizza",
                description: "Bell peppers, onions, mushrooms, and olives",
                price: 279,
                image: "https://images.unsplash.com/photo-1511689915202-d421cab3c221?w=400"
            },
            {
                id: "pizza_4",
                name: "Cheese Burst Pizza",
                description: "Extra cheese with crispy crust",
                price: 399,
                image: "https://images.unsplash.com/photo-1593560708920-e50fc929655d?w=400"
            },
            {
                id: "pizza_5",
                name: "Non-Veg Supreme",
                description: "Chicken, pepperoni, and bacon",
                price: 429,
                image: "https://images.unsplash.com/photo-1545521521-57bd221bdee3?w=400"
            },
            {
                id: "pizza_6",
                name: "BBQ Chicken Pizza",
                description: "Tender chicken with smoky BBQ sauce",
                price: 399,
                image: "https://images.unsplash.com/photo-1600028068383-ea12d440f829?w=400"
            }
        ]
    },
    Burger: {
        name: "Burger",
        description: "Juicy burgers with premium ingredients",
        icon: "🍔",
        varieties: [
            {
                id: "burger_1",
                name: "Classic Cheeseburger",
                description: "Beef patty with melted cheese",
                price: 199,
                image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400"
            },
            {
                id: "burger_2",
                name: "Double Burger",
                description: "Two beef patties with double cheese",
                price: 299,
                image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400"
            },
            {
                id: "burger_3",
                name: "Chicken Burger",
                description: "Crispy chicken patty with special sauce",
                price: 229,
                image: "https://images.unsplash.com/photo-1562547256-5898-4c3d-9c53-8ef59e5e93b5?w=400"
            },
            {
                id: "burger_4",
                name: "Veggie Burger",
                description: "Plant-based patty with fresh veggies",
                price: 189,
                image: "https://images.unsplash.com/photo-1590080876-8664a5d26c1f?w=400"
            },
            {
                id: "burger_5",
                name: "Spicy Tandoori Burger",
                description: "Indian style tandoori chicken burger",
                price: 249,
                image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400"
            },
            {
                id: "burger_6",
                name: "Premium Gourmet Burger",
                description: "Wagyu beef with caramelized onions",
                price: 399,
                image: "https://images.unsplash.com/photo-1550547990-ee5a8a63a0fa?w=400"
            }
        ]
    },
    Chinese: {
        name: "Chinese",
        description: "Authentic Chinese cuisine with bold flavors",
        icon: "🥘",
        varieties: [
            {
                id: "chinese_1",
                name: "Hakka Noodles",
                description: "Stir-fried noodles with vegetables",
                price: 249,
                image: "https://images.unsplash.com/photo-1612874742237-6526221fcf4f?w=400"
            },
            {
                id: "chinese_2",
                name: "Chow Mein",
                description: "Crispy noodles with chicken and veggies",
                price: 279,
                image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400"
            },
            {
                id: "chinese_3",
                name: "Fried Rice",
                description: "Golden fried rice with eggs and veggies",
                price: 249,
                image: "https://images.unsplash.com/photo-1609787829144-5c1b2bfd49c7?w=400"
            },
            {
                id: "chinese_4",
                name: "Manchurian",
                description: "Crispy balls in spicy manchurian sauce",
                price: 299,
                image: "https://images.unsplash.com/photo-1612874742237-6526221fcf4f?w=400"
            },
            {
                id: "chinese_5",
                name: "Sweet & Sour Chicken",
                description: "Chicken in tangy sweet and sour sauce",
                price: 329,
                image: "https://images.unsplash.com/photo-1609787829144-5c1b2bfd49c7?w=400"
            },
            {
                id: "chinese_6",
                name: "Dragon Chicken",
                description: "Spiced chicken with scallions",
                price: 349,
                image: "https://images.unsplash.com/photo-1612874742237-6526221fcf4f?w=400"
            }
        ]
    },
    Biryani: {
        name: "Biryani",
        description: "Aromatic biryani varieties with fragrant rice",
        icon: "🍚",
        varieties: [
            {
                id: "biryani_1",
                name: "Hyderabadi Chicken Biryani",
                description: "Traditional biryani with marinated chicken",
                price: 349,
                image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a104?w=400"
            },
            {
                id: "biryani_2",
                name: "Lucknowi Mutton Biryani",
                description: "Tender mutton biryani with aromatic spices",
                price: 429,
                image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400"
            },
            {
                id: "biryani_3",
                name: "Kolkata Biryani",
                description: "Biryani with potatoes and boiled egg",
                price: 299,
                image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a104?w=400"
            },
            {
                id: "biryani_4",
                name: "Seafood Biryani",
                description: "Prawns and fish in fragrant biryani",
                price: 499,
                image: "https://images.unsplash.com/photo-1612874742237-6526221fcf4f?w=400"
            },
            {
                id: "biryani_5",
                name: "Vegetable Biryani",
                description: "Mixed vegetables in aromatic rice",
                price: 249,
                image: "https://images.unsplash.com/photo-1603852313252-b68d16ffcd9e?w=400"
            },
            {
                id: "biryani_6",
                name: "Gosht Ke Dum Biryani",
                description: "Slow-cooked lamb with basmati rice",
                price: 459,
                image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400"
            }
        ]
    },
    Desserts: {
        name: "Desserts",
        description: "Sweet treats and delicious desserts",
        icon: "🍰",
        varieties: [
            {
                id: "dessert_1",
                name: "Chocolate Cake",
                description: "Moist chocolate cake with cream",
                price: 199,
                image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400"
            },
            {
                id: "dessert_2",
                name: "Cheesecake",
                description: "Creamy New York style cheesecake",
                price: 249,
                image: "https://images.unsplash.com/photo-1606312519331-379a858e3cb2?w=400"
            },
            {
                id: "dessert_3",
                name: "Gulab Jamun",
                description: "Fried milk solids in sweet syrup",
                price: 149,
                image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400"
            },
            {
                id: "dessert_4",
                name: "Ice Cream Sundae",
                description: "Three scoops with toppings",
                price: 179,
                image: "https://images.unsplash.com/photo-1563805042-7684c019e157?w=400"
            },
            {
                id: "dessert_5",
                name: "Tiramisu",
                description: "Italian mascarpone cream dessert",
                price: 299,
                image: "https://images.unsplash.com/photo-1571115176098-24ec42ed204d?w=400"
            },
            {
                id: "dessert_6",
                name: "Kheer (Rice Pudding)",
                description: "Traditional Indian rice pudding",
                price: 129,
                image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400"
            }
        ]
    },
    Beverages: {
        name: "Beverages",
        description: "Refreshing drinks and beverages",
        icon: "🥤",
        varieties: [
            {
                id: "beverage_1",
                name: "Fresh Orange Juice",
                description: "Freshly squeezed orange juice",
                price: 99,
                image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400"
            },
            {
                id: "beverage_2",
                name: "Iced Coffee",
                description: "Chilled coffee with ice and milk",
                price: 129,
                image: "https://images.unsplash.com/photo-1517668808822-9ebb02ae2a0e?w=400"
            },
            {
                id: "beverage_3",
                name: "Mango Lassi",
                description: "Yogurt-based mango drink",
                price: 119,
                image: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=400"
            },
            {
                id: "beverage_4",
                name: "Iced Tea",
                description: "Refreshing ice tea with lemon",
                price: 79,
                image: "https://images.unsplash.com/photo-1562788869-58becba4a6a4?w=400"
            },
            {
                id: "beverage_5",
                name: "Smoothie Bowl",
                description: "Thick smoothie with granola toppings",
                price: 189,
                image: "https://images.unsplash.com/photo-1590301157890-4810ed1d4121?w=400"
            },
            {
                id: "beverage_6",
                name: "Mojito",
                description: "Mint, lime, and soda mocktail",
                price: 149,
                image: "https://images.unsplash.com/photo-1559181286-d3fee5d55364?w=400"
            }
        ]
    }
};

// Cart data
let cart = [];

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    updateRatingDisplay();
    loadRestaurants({});
});

// Show main page
function showMainPage() {
    document.getElementById('cuisineDetailsPage').style.display = 'none';
    document.getElementById('mainCart').style.display = 'block';
    document.getElementById('restaurants').style.display = 'block';
}

// Show cuisine details page
function showCuisineDetails(cuisineKey) {
    const cuisine = cuisineData[cuisineKey];
    
    document.getElementById('restaurants').style.display = 'none';
    document.getElementById('mainCart').style.display = 'none';
    document.getElementById('cuisineDetailsPage').style.display = 'block';
    
    document.getElementById('cuisineName').textContent = cuisine.name;
    document.getElementById('cuisineDesc').textContent = cuisine.description;
    
    const varietiesDiv = document.getElementById('cuisineVarieties');
    varietiesDiv.innerHTML = '';
    
    cuisine.varieties.forEach(variety => {
        const varietyCard = document.createElement('div');
        varietyCard.className = 'variety-card';
        varietyCard.innerHTML = `
            <img src="${variety.image}" alt="${variety.name}" class="variety-image" onerror="this.src='https://via.placeholder.com/280x220?text=${variety.name}'">
            <div class="variety-info">
                <div class="variety-name">${variety.name}</div>
                <div class="variety-description">${variety.description}</div>
                <div class="variety-price">₹${variety.price}</div>
                <button class="add-variety-btn" onclick="addToCart('${variety.id}', '${variety.name}', ${variety.price})">Add to Cart</button>
            </div>
        `;
        varietiesDiv.appendChild(varietyCard);
    });
    
    window.scrollTo(0, 0);
}

// Load restaurants as categories
function loadRestaurants(filters) {
    const restaurantListDiv = document.getElementById('restaurantList');
    restaurantListDiv.innerHTML = '';

    for (const [key, cuisine] of Object.entries(cuisineData)) {
        const restaurantCard = document.createElement('div');
        restaurantCard.className = 'restaurant-card';
        restaurantCard.style.cursor = 'pointer';
        restaurantCard.onclick = () => showCuisineDetails(key);
        restaurantCard.innerHTML = `
            <img src="${cuisine.varieties[0].image}" alt="${cuisine.name}" class="restaurant-image" onerror="this.src='https://via.placeholder.com/250x200'">
            <div class="restaurant-info">
                <div class="restaurant-name">${cuisine.name}</div>
                <div class="restaurant-cuisine">${cuisine.description}</div>
                <div class="restaurant-rating">
                    <span class="rating">⭐ 4.5</span>
                    <span class="delivery-time">30-40 min</span>
                </div>
                <div class="restaurant-cost">₹${Math.min(...cuisine.varieties.map(v => v.price))}-${Math.max(...cuisine.varieties.map(v => v.price))}</div>
                <button class="add-to-cart-btn" onclick="event.stopPropagation(); showCuisineDetails('${key}')">View Menu</button>
            </div>
        `;
        restaurantListDiv.appendChild(restaurantCard);
    }
}

// Search functionality
function searchFood() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    
    if (searchTerm === '') {
        loadRestaurants({});
        return;
    }

    const restaurantListDiv = document.getElementById('restaurantList');
    restaurantListDiv.innerHTML = '';

    for (const [key, cuisine] of Object.entries(cuisineData)) {
        if (cuisine.name.toLowerCase().includes(searchTerm)) {
            const restaurantCard = document.createElement('div');
            restaurantCard.className = 'restaurant-card';
            restaurantCard.onclick = () => showCuisineDetails(key);
            restaurantCard.innerHTML = `
                <img src="${cuisine.varieties[0].image}" alt="${cuisine.name}" class="restaurant-image">
                <div class="restaurant-info">
                    <div class="restaurant-name">${cuisine.name}</div>
                    <div class="restaurant-cuisine">${cuisine.description}</div>
                    <div class="restaurant-rating">
                        <span class="rating">⭐ 4.5</span>
                        <span class="delivery-time">30-40 min</span>
                    </div>
                    <div class="restaurant-cost">₹${Math.min(...cuisine.varieties.map(v => v.price))}-${Math.max(...cuisine.varieties.map(v => v.price))}</div>
                    <button class="add-to-cart-btn" onclick="event.stopPropagation(); showCuisineDetails('${key}')">View Menu</button>
                </div>
            `;
            restaurantListDiv.appendChild(restaurantCard);
        }
    }

    if (restaurantListDiv.children.length === 0) {
        restaurantListDiv.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 40px;">No results found</p>';
    }
}

// Filter by category
function filterByCategory(category) {
    showCuisineDetails(category);
}

// Filter by rating
function filterByRating(rating) {
    const ratingValue = parseInt(rating);
    document.getElementById('ratingValue').textContent = ratingValue;
}

// Reset filters
function resetFilters() {
    document.getElementById('ratingFilter').value = 1;
    updateRatingDisplay();
    loadRestaurants({});
}

// Update rating display
function updateRatingDisplay() {
    document.getElementById('ratingValue').textContent = '1';
}

// Add item to cart
function addToCart(itemId, itemName, price) {
    const existingItem = cart.find(item => item.id === itemId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: itemId,
            name: itemName,
            price: price,
            quantity: 1
        });
    }

    updateCart();
    showNotification(`Added ${itemName} to cart!`);
    window.scrollTo(0, document.getElementById('mainCart').offsetTop);
}

// Update cart display
function updateCart() {
    const cartItemsDiv = document.getElementById('cartItems');

    if (cart.length === 0) {
        cartItemsDiv.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        updateCartTotals();
        return;
    }

    cartItemsDiv.innerHTML = '';
    let subtotal = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;

        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-details">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">₹${itemTotal}</div>
            </div>
            <div class="cart-item-quantity">
                <button class="qty-btn" onclick="updateQuantity('${item.id}', -1)">−</button>
                <span>${item.quantity}</span>
                <button class="qty-btn" onclick="updateQuantity('${item.id}', 1)">+</button>
                <button class="remove-btn" onclick="removeFromCart('${item.id}')">Remove</button>
            </div>
        `;
        cartItemsDiv.appendChild(cartItem);
    });

    updateCartTotals();
}

// Update cart totals
function updateCartTotals() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const delivery = subtotal > 0 ? 50 : 0;
    const tax = Math.round(subtotal * 0.05);
    const total = subtotal + delivery + tax;

    document.getElementById('subtotal').textContent = subtotal;
    document.getElementById('delivery').textContent = delivery;
    document.getElementById('tax').textContent = tax;
    document.getElementById('total').textContent = total;
}

// Update item quantity
function updateQuantity(itemId, change) {
    const item = cart.find(item => item.id === itemId);
    
    if (item) {
        item.quantity += change;
        
        if (item.quantity <= 0) {
            removeFromCart(itemId);
        } else {
            updateCart();
        }
    }
}

// Remove item from cart
function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    updateCart();
    showNotification('Item removed from cart');
}

// Proceed to checkout
function proceedToCheckout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!', 'error');
        return;
    }

    // Update checkout page
    const checkoutItemsDiv = document.getElementById('checkoutOrderItems');
    checkoutItemsDiv.innerHTML = '';

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        const checkoutItem = document.createElement('div');
        checkoutItem.className = 'checkout-item';
        checkoutItem.innerHTML = `
            <div class="checkout-item-details">
                <h4>${item.name}</h4>
                <p>Quantity: ${item.quantity} × ₹${item.price}</p>
            </div>
            <div class="checkout-item-price">₹${itemTotal}</div>
        `;
        checkoutItemsDiv.appendChild(checkoutItem);
    });

    // Update payment summary
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const delivery = 50;
    const tax = Math.round(subtotal * 0.05);
    const total = subtotal + delivery + tax;

    document.getElementById('checkoutSubtotal').textContent = subtotal;
    document.getElementById('checkoutDelivery').textContent = delivery;
    document.getElementById('checkoutTax').textContent = tax;
    document.getElementById('checkoutTotal').textContent = total;

    // Show checkout page
    document.getElementById('mainCart').style.display = 'none';
    document.getElementById('checkoutPage').style.display = 'block';
    window.scrollTo(0, 0);
}

// Back to cart from checkout
function backToCart() {
    document.getElementById('checkoutPage').style.display = 'none';
    document.getElementById('mainCart').style.display = 'block';
    window.scrollTo(0, document.getElementById('mainCart').offsetTop);
}

// Complete payment
function completePayment() {
    const total = document.getElementById('checkoutTotal').textContent;
    const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    showNotification(`✓ Order Placed Successfully! Total: ₹${total}`);
    
    // Clear cart and reset
    setTimeout(() => {
        cart = [];
        updateCart();
        document.getElementById('checkoutPage').style.display = 'none';
        document.getElementById('mainCart').style.display = 'block';
        document.querySelector('form').reset();
        window.scrollTo(0, 0);
    }, 2000);
}

// Show notification
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        background-color: ${type === 'error' ? '#ff6b6b' : '#4CAF50'};
        color: white;
        padding: 15px 20px;
        border-radius: 4px;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Search on Enter key
document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                searchFood();
            }
        });
    }
});
