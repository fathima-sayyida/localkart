
// =================================
// 1. ADD PRODUCT TO CART
// =================================

function addToCart(name, price) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let product = {
        name: name,
        price: price
    };

    cart.push(product);

    localStorage.setItem("cart", JSON.stringify(cart));

    alert(name + " added to cart!");
}


// =================================
// 2. DISPLAY CART PRODUCTS
// =================================

function displayCart() {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let cartItems = document.getElementById("cartItems");
    let totalPrice = document.getElementById("totalPrice");

    if (cartItems == null) {
        return;
    }

    cartItems.innerHTML = "";

    let total = 0;

    if (cart.length == 0) {
        cartItems.innerHTML = "<p>Your cart is empty!</p>";
    }

    for (let i = 0; i < cart.length; i++) {

        cartItems.innerHTML += `
            <div class="cart-product">
                <h3>${cart[i].name}</h3>
                <p>Price: ₹${cart[i].price}</p>
                <button onclick="removeProduct(${i})">Remove</button>
            </div>
        `;

        total = total + cart[i].price;
    }

    if (totalPrice != null) {
        totalPrice.innerHTML = total;
    }
}


// =================================
// 3. REMOVE PRODUCT FROM CART
// =================================

function removeProduct(index) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.splice(index, 1);

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();
}


// =================================
// 4. CHECKOUT
// =================================

function checkout() {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (cart.length == 0) {

        alert("Your cart is empty!");

    }
    else {

        let orders = JSON.parse(localStorage.getItem("orders")) || [];

        let total = 0;

        for (let i = 0; i < cart.length; i++) {
            total = total + cart[i].price;
        }

        let order = {
            items: cart,
            total: total
        };

        orders.push(order);

        localStorage.setItem("orders", JSON.stringify(orders));

        alert("Your order has been placed successfully!");

        localStorage.removeItem("cart");

        displayCart();
    }
}


// =================================
// 5. ADD VENDOR PRODUCT
// =================================

function addVendorProduct() {

    let name = document.getElementById("productName").value;
    let price = document.getElementById("productPrice").value;
    let category = document.getElementById("productCategory").value;

    if (name == "" || price == "") {

        alert("Please enter product details!");

    }
    else {

        let products = JSON.parse(localStorage.getItem("vendorProducts")) || [];

        let product = {
            name: name,
            price: Number(price),
            category: category
        };

        products.push(product);

        localStorage.setItem("vendorProducts", JSON.stringify(products));

        alert("Product added successfully!");

        document.getElementById("productForm").reset();

        displayVendorProducts();
    }
}


// =================================
// 6. DISPLAY VENDOR PRODUCTS
// =================================

function displayVendorProducts() {

    let products = JSON.parse(localStorage.getItem("vendorProducts")) || [];

    let area = document.getElementById("vendorProducts");

    if (area == null) {
        return;
    }

    area.innerHTML = "";

    if (products.length == 0) {
        area.innerHTML = "<p>No products added yet.</p>";
    }

    for (let i = 0; i < products.length; i++) {

        area.innerHTML += `
            <div class="vendor-product">
                <h3>${products[i].name}</h3>
                <p>Category: ${products[i].category}</p>
                <p>Price: ₹${products[i].price}</p>
                <button onclick="deleteVendorProduct(${i})">Delete</button>
            </div>
        `;
    }
}


// =================================
// 7. DELETE VENDOR PRODUCT
// =================================

function deleteVendorProduct(index) {

    let products = JSON.parse(localStorage.getItem("vendorProducts")) || [];

    products.splice(index, 1);

    localStorage.setItem("vendorProducts", JSON.stringify(products));

    displayVendorProducts();
}


// =================================
// 8. ADMIN DASHBOARD
// =================================

function displayAdmin() {

    let products = JSON.parse(localStorage.getItem("vendorProducts")) || [];
    let orders = JSON.parse(localStorage.getItem("orders")) || [];

    let productArea = document.getElementById("adminProducts");
    let orderArea = document.getElementById("adminOrders");

    if (productArea == null || orderArea == null) {
        return;
    }

    document.getElementById("productCount").innerHTML = products.length;
    document.getElementById("orderCount").innerHTML = orders.length;

    // Display products

    productArea.innerHTML = "";

    if (products.length == 0) {
        productArea.innerHTML = "<p>No vendor products available.</p>";
    }

    for (let i = 0; i < products.length; i++) {

        productArea.innerHTML += `
            <div class="admin-box">
                <h3>${products[i].name}</h3>
                <p>Category: ${products[i].category}</p>
                <p>Price: ₹${products[i].price}</p>
            </div>
        `;
    }

    // Display orders

    orderArea.innerHTML = "";

    if (orders.length == 0) {
        orderArea.innerHTML = "<p>No customer orders yet.</p>";
    }

    for (let i = 0; i < orders.length; i++) {

        orderArea.innerHTML += `
            <div class="admin-box">
                <h3>Order ${i + 1}</h3>
                <p>Total Amount: ₹${orders[i].total}</p>
                <p>Products:</p>
        `;

        for (let j = 0; j < orders[i].items.length; j++) {

            orderArea.innerHTML += `
                <p>${orders[i].items[j].name}</p>
            `;
        }

        orderArea.innerHTML += "</div>";
    }
}


// =================================
// 9. HOME PAGE IMAGE SLIDER
// =================================

let bannerImages = [
    "https://images.unsplash.com/photo-1542838132-92c53300491e?w=1400",
    "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=1400",
    "https://images.unsplash.com/photo-1543168256-418811576931?w=1400"
];

let currentImage = 0;

function changeBanner() {

    let banner = document.getElementById("mainBanner");

    if (banner == null) {
        return;
    }

    banner.style.backgroundImage = "url('" + bannerImages[currentImage] + "')";

    currentImage++;

    if (currentImage == bannerImages.length) {
        currentImage = 0;
    }
}


// =================================
// 10. LOAD PAGE FUNCTIONS
// =================================

displayCart();

displayVendorProducts();

displayAdmin();

changeBanner();

setInterval(changeBanner, 5000);
