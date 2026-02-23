// ==========================
// INITIAL SETUP
// ==========================

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function updateCartCount() {
    const count = document.getElementById("cart-count");
    if (!count) return;

    let totalItems = 0;
    cart.forEach(item => totalItems += item.quantity || 0);
    count.textContent = totalItems;
}

updateCartCount();


// ==========================
// RESTAURANT DATA (12)
// ==========================
const restaurants = [
    {
        id: 1,
        name: "Spicy Treat",
        rating: "4.3",
        cuisine: "Indian",
        image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&h=400&fit=crop"
    },
    {
        id: 2,
        name: "Italian Hub",
        rating: "4.5",
        cuisine: "Italian",
        image: "https://images.unsplash.com/photo-1594007654729-407eedc4be65?w=600&h=400&fit=crop"
    },
    {
        id: 3,
        name: "Burger Point",
        rating: "4.1",
        cuisine: "Fast Food",
        image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=600&h=400&fit=crop"
    },
    {
    id: 4,
    name: "Royal Biryani",
    rating: "4.4",
    cuisine: "Biryani",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=600&q=80"
},
    {
        id: 5,
        name: "Green Bowl",
        rating: "4.0",
        cuisine: "Healthy",
        image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=600&h=400&fit=crop"
    },
    {
        id: 6,
        name: "Tandoori Nights",
        rating: "4.2",
        cuisine: "North Indian",
        image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&h=400&fit=crop"
    },
    {
        id: 7,
        name: "Urban Tadka",
        rating: "4.3",
        cuisine: "Fusion",
        image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&h=400&fit=crop"
    },
    {
        id: 8,
        name: "Campus Cafe",
        rating: "4.1",
        cuisine: "Snacks",
        image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&h=400&fit=crop"
    },
    {
    id: 9,
    name: "Pizza Palace",
    rating: "4.6",
    cuisine: "Pizza",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80"
},
{
    id: 10,
    name: "Noodle House",
    rating: "4.2",
    cuisine: "Chinese",
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=600&q=80"
},
    {
        id: 11,
        name: "Desi Flavors",
        rating: "4.4",
        cuisine: "Indian",
        image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600&h=400&fit=crop"
    },
    {
        id: 12,
        name: "Grill Junction",
        rating: "4.3",
        cuisine: "Grill",
        image: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=600&h=400&fit=crop"
    }
];

// ==========================
// PAGINATION (INDEX PAGE)
// ==========================

const restaurantContainer = document.getElementById("restaurant-container");
let currentPage = 0;
const restaurantsPerPage = 4;

function displayRestaurants() {
    if (!restaurantContainer) return;

    restaurantContainer.innerHTML = "";

    const start = currentPage * restaurantsPerPage;
    const end = start + restaurantsPerPage;

    const paginated = restaurants.slice(start, end);

    paginated.forEach(res => {
        const card = document.createElement("div");
        card.className = "restaurant-card";

        card.innerHTML = `
            <img src="${res.image}">
            <h3>${res.name}</h3>
            <p>⭐ ${res.rating}</p>
            <p>${res.cuisine}</p>
        `;

        card.addEventListener("click", () => {
            localStorage.setItem("selectedRestaurant", JSON.stringify(res));
            window.location.href = "menu.html";
        });

        restaurantContainer.appendChild(card);
    });
}

displayRestaurants();

const nextBtn = document.getElementById("next-btn");
const prevBtn = document.getElementById("prev-btn");

if (nextBtn) {
    nextBtn.addEventListener("click", () => {
        if ((currentPage + 1) * restaurantsPerPage < restaurants.length) {
            currentPage++;
            displayRestaurants();
        }
    });
}

if (prevBtn) {
    prevBtn.addEventListener("click", () => {
        if (currentPage > 0) {
            currentPage--;
            displayRestaurants();
        }
    });
}


// ==========================
// MENU GENERATOR (8 ITEMS PER RESTAURANT)
// ==========================

const foodItems = [
    "Paneer Butter Masala",
    "Veg Biryani",
    "Margherita Pizza",
    "White Sauce Pasta",
    "Veg Burger",
    "French Fries",
    "Hakka Noodles",
    "Chole Bhature",
    "Masala Dosa",
    "Chocolate Cake"
];

function generateMenuItems() {

    const foodItems = [
        {
            name: "Paneer Butter Masala",
            image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398"
        },
        {
            name: "Veg Biryani",
            image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0"
        },
        {
           name: "Margherita Pizza",
           image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80"
    },
        {
            name: "White Sauce Pasta",
            image: "https://images.unsplash.com/photo-1525755662778-989d0524087e"
        },
        {
            name: "Veg Burger",
            image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd"
        },
        {
            name: "French Fries",
            image: "https://images.unsplash.com/photo-1576107232684-1279f390859f"
        },
        {
            name: "Hakka Noodles",
           image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=600&q=80"
  },
        {
            name: "Chocolate Cake",
            image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587"
        }
    ];

    let menu = [];

    foodItems.forEach((item, index) => {
        menu.push({
            id: index + 1,
            name: item.name,
            price: 120 + Math.floor(Math.random() * 200),
            image: item.image + "?w=600&h=400&fit=crop"
        });
    });

    return menu;
}


// ==========================
// MENU PAGE LOGIC
// ==========================

const selectedRestaurant = JSON.parse(localStorage.getItem("selectedRestaurant"));
const menuContainer = document.getElementById("menu-container");

if (menuContainer) {

    if (!selectedRestaurant) {
        menuContainer.innerHTML = "<p>Please select a restaurant first.</p>";
    } else {

        const title = document.getElementById("restaurant-name");
        if (title) title.textContent = selectedRestaurant.name;

        const items = generateMenuItems();

        items.forEach(item => {

            const card = document.createElement("div");
            card.className = "menu-card";

            card.innerHTML = `
                <img src="${item.image}">
                <h3>${item.name}</h3>
                <p>₹${item.price}</p>
                <button>Add to Cart</button>
            `;

            card.querySelector("button").addEventListener("click", () => {
                addToCart(item);
            });

            menuContainer.appendChild(card);
        });
    }
}


// ==========================
// CART LOGIC
// ==========================

function addToCart(item) {

    const existingItem = cart.find(cartItem => cartItem.id === item.id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...item, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    alert("Item added to cart!");
}

const cartContainer = document.getElementById("cart-container");
const totalPriceElement = document.getElementById("total-price");

function displayCart() {

    if (!cartContainer) return;

    cartContainer.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {

        total += item.price * item.quantity;

        const div = document.createElement("div");
        div.className = "cart-item";

        div.innerHTML = `
            <h4>${item.name}</h4>
            <div class="quantity-controls">
                <button class="decrease" data-index="${index}">−</button>
                <span>${item.quantity}</span>
                <button class="increase" data-index="${index}">+</button>
                <button class="remove" data-index="${index}">Remove</button>
            </div>
            <p>₹${item.price * item.quantity}</p>
        `;

        cartContainer.appendChild(div);
    });

    if (totalPriceElement) {
        totalPriceElement.textContent = total;
    }
}

displayCart();

if (cartContainer) {
    cartContainer.addEventListener("click", (e) => {

        const index = e.target.dataset.index;
        if (index === undefined) return;

        if (e.target.classList.contains("increase")) {
            cart[index].quantity++;
        }

        if (e.target.classList.contains("decrease")) {
            cart[index].quantity--;
            if (cart[index].quantity === 0) {
                cart.splice(index, 1);
            }
        }

        if (e.target.classList.contains("remove")) {
            cart.splice(index, 1);
        }

        localStorage.setItem("cart", JSON.stringify(cart));
        updateCartCount();
        displayCart();
    });
}


// ==========================
// CHECKOUT PAGE
// ==========================

const summary = document.getElementById("order-summary");
const finalTotal = document.getElementById("final-total");
const placeOrderBtn = document.getElementById("place-order");

if (summary) {

    let total = 0;
    summary.innerHTML = "";

    cart.forEach(item => {
        total += item.price * item.quantity;

        const p = document.createElement("p");
        p.textContent = `${item.name} × ${item.quantity}`;
        summary.appendChild(p);
    });

    if (finalTotal) {
        finalTotal.textContent = total;
    }
}

if (placeOrderBtn) {
    placeOrderBtn.addEventListener("click", () => {
        alert("🎉 Order placed successfully!");
        localStorage.removeItem("cart");
        window.location.href = "index.html";
    });
}
// ==========================
// PROCEED TO CHECKOUT BUTTON
// ==========================

const checkoutBtn = document.getElementById("checkout-btn");

if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {

        if (cart.length === 0) {
            alert("Your cart is empty!");
            return;
        }

        window.location.href = "checkout.html";
    });
}