const API_BASE = "https://assignment3-image-latest.onrender.com";

function fetchProducts() {
    fetch(`${API_BASE}/products/`)
        .then(res => res.json())
        .then(displayProducts)
        .catch(err => console.error("Failed to fetch products", err));
}

function displayProducts(products) {
    const container = document.getElementById("product-grid");
    container.innerHTML = "";

    products.forEach(p => {
        const col = document.createElement("div");
        col.className = "col-md-4 mb-4";
        col.innerHTML = `
            <div class="card h-100">
                <img src="${p.image}" class="card-img-top" alt="${p.name}" style="height:200px; object-fit:cover;">
                <div class="card-body">
                    <h5 class="card-title">${p.name}</h5>
                    <p class="card-text">${p.description}</p>
                    <p><strong>Price:</strong> $${p.price}</p>
                    <p><strong>SKU:</strong> ${p.sku}</p>
                    <button class="btn btn-primary" onclick="addToCart(${p.id})">Add to Cart</button>
                </div>
            </div>
        `;
        container.appendChild(col);
    });
}

function getCart() {
    fetch(`${API_BASE}/cart/get`)
        .then(res => res.json())
        .then(displayCart)
        .catch(err => console.error("Failed to get cart", err));
}

function displayCart(cart) {
    const cartItems = document.getElementById("cart-items");
    const totalDisplay = document.getElementById("total-price");
    let total = 0;

    cartItems.innerHTML = cart.items.map(item => {
        const cost = item.product.price * item.quantity;
        total += cost;
        return `
            <div class="card mb-2">
                <div class="card-body d-flex justify-content-between align-items-center">
                    <div class="d-flex align-items-center">
                    <img src="${item.product.image}" alt="${item.product.name}" width="60" height="60" style="object-fit:cover; margin-right:15px;">
                        <div>
                        <h5>${item.product.name}</h5>
                        <p>${item.quantity} x $${item.product.price} = $${cost.toFixed(2)}</p>
                    </div>
                    </div>
                    <button class="btn btn-danger" onclick="removeFromCart(${item.id})">Remove</button>
                </div>
            </div>
        `;
    }).join('');

    totalDisplay.textContent = total.toFixed(2);
}

function addToCart(productId) {
    fetch(`${API_BASE}/cart/add/${productId}?quantity=1`, {
        method: 'POST'
    })
        .then(res => {
            if (res.ok) alert("✅ Added to cart");
            else return res.json().then(data => { throw new Error(data.message || "Failed to add"); });
        })
        .catch(err => alert("" + err.message));
}


function removeFromCart(cartItemId) {
    fetch(`${API_BASE}/cart/remove/${cartItemId}`, {
        method: 'DELETE'
    })
        .then(res => {
            if (res.ok) {
                alert("🗑️ Removed from cart");
                getCart();
            } else {
                alert("Failed to remove");
            }
        });
}

function emptyCart() {
    fetch(`${API_BASE}/cart/emptycart`, {
        method: 'DELETE'
    })
        .then(res => {
            if (res.ok) {
                alert("🧹 Cart emptied");
                getCart();
            } else {
                alert("Failed to empty cart");
            }
        });
}

window.onload = function () {
    if (window.location.pathname.includes("index.html") || window.location.pathname === "/") {
        fetchProducts();
    }
    if (window.location.pathname.includes("cart.html")) {
        getCart();
    }
};
