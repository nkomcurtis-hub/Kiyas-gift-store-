document.addEventListener("DOMContentLoaded", () => {

let cart = JSON.parse(localStorage.getItem("cart")) || [];

/* =========================
   CART ICON (ALWAYS VISIBLE)
========================= */
const cartIcon = document.createElement("div");
cartIcon.id = "cart-icon";

cartIcon.innerHTML = `
  🛒 <span id="cart-count">0</span>
`;

document.querySelector("header").appendChild(cartIcon);

/* =========================
   CART PANEL (HIDDEN)
========================= */
const cartPanel = document.createElement("div");
cartPanel.id = "cart-panel";

document.body.appendChild(cartPanel);

/* =========================
   SAVE CART
========================= */
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

/* =========================
   UPDATE ICON COUNT
========================= */
function updateCartCount() {
    document.getElementById("cart-count").textContent =
        cart.reduce((sum, item) => sum + item.qty, 0);
}

/* =========================
   CHECKOUT FUNCTION (NEW)
========================= */
function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty");
        return;
    }

    let total = 0;

    cart.forEach(item => {
        total += item.price * item.qty;
    });

    alert(
        "PAYMENT DETAILS\n\n" +
        "Bank: Your Bank Name\n" +
        "Account Name: Kiya's Gift Store\n" +
        "Account Number: 1234567890\n\n" +
        "Total: ₦" + total
    );

    // clear cart after checkout
    cart = [];
    saveCart();
    updateCartCount();
    renderCart();
}

/* =========================
   RENDER CART PANEL
========================= */
function renderCart() {

    if (cart.length === 0) {
        cartPanel.innerHTML = "<p>Your cart is empty</p>";
        return;
    }

    let total = 0;

    cartPanel.innerHTML = cart.map((item, index) => {
        total += item.price * item.qty;

        return `
            <div class="cart-item">
                <div>
                    <strong>${item.name}</strong><br>
                    ₦${item.price} × ${item.qty}
                </div>

                <div class="cart-actions">
                    <button onclick="increaseQty(${index})">+</button>
                    <button onclick="decreaseQty(${index})">-</button>
                    <button onclick="removeItem(${index})">X</button>
                </div>
            </div>
        `;
    }).join("");

    cartPanel.innerHTML += `
        <hr>
        <strong>Total: ₦${total}</strong>
        <br><br>
        <button id="checkoutBtn">Checkout</button>
    `;

    // attach checkout event AFTER render
    setTimeout(() => {
        const btn = document.getElementById("checkoutBtn");
        if (btn) {
            btn.addEventListener("click", checkout);
        }
    }, 0);
}

/* =========================
   TOGGLE CART (CLICK ICON)
========================= */
cartIcon.addEventListener("click", () => {
    cartPanel.classList.toggle("show");
    renderCart();
});

/* =========================
   ADD TO CART
========================= */
document.querySelectorAll(".product-card").forEach(card => {

    const button = card.querySelector("button");
    const name = card.querySelector("h3").textContent;
    const price = parseInt(
        card.querySelector("p").textContent.replace(/[₦,]/g, "")
    );

    button.addEventListener("click", () => {

        const existing = cart.find(item => item.name === name);

        if (existing) {
            existing.qty++;
        } else {
            cart.push({ name, price, qty: 1 });
        }

        saveCart();
        updateCartCount();

        button.textContent = "Added ✔";
        button.style.background = "#1f7a4a";

        setTimeout(() => {
            button.textContent = "Buy Now";
            button.style.background = "";
        }, 800);
    });
});

/* =========================
   CART ACTIONS
========================= */
window.removeItem = function(index) {
    cart.splice(index, 1);
    saveCart();
    updateCartCount();
    renderCart();
};

window.increaseQty = function(index) {
    cart[index].qty++;
    saveCart();
    updateCartCount();
    renderCart();
};

window.decreaseQty = function(index) {
    cart[index].qty--;

    if (cart[index].qty <= 0) {
        cart.splice(index, 1);
    }

    saveCart();
    updateCartCount();
    renderCart();
};
/* =========================
COMMENTS SYSTEM
========================= */

const submitComment =
document.getElementById("submitComment");

if (submitComment) {

submitComment.addEventListener("click", () => {

const name =
document.getElementById("nameInput").value;

const comment =
document.getElementById("commentInput").value;

if (!name || !comment) {
    alert("Please enter name and comment.");
    return;
}

const commentList =
document.getElementById("commentList");

const commentItem =
document.createElement("div");

commentItem.classList.add("comment-item");

commentItem.innerHTML = `
    <strong>${name}</strong>
    <p>${comment}</p>
`;

commentList.prepend(commentItem);

document.getElementById("nameInput").value = "";
document.getElementById("commentInput").value = "";

});

}

/* =========================
WHATSAPP ORDER
========================= */

document.addEventListener("click", (e) => {

if (e.target.id === "whatsappOrder") {

const name =
document.getElementById("customerName")?.value || "";

const phone =
document.getElementById("customerPhone")?.value || "";

const address =
document.getElementById("customerAddress")?.value || "";

if (!name || !phone || !address) {
    alert("Please fill in delivery details.");
    return;
}

let total = 0;
let products = "";

cart.forEach(item => {

    total += item.price * item.qty;

    products +=
    `${item.name} x${item.qty}%0A`;
});

const message =

"New Order%0A Name: ${name}%0A Phone: ${phone}%0A Address: ${address}%0A%0A ${products}%0ATotal: ₦${total}";

window.open(
"https://wa.me/?text=" + message,
"_blank"
);

}

});11
/* =========================
   INIT
========================= */
updateCartCount();

});