let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(name, price, img) {
    let product = cart.find(item => item.name === name);

    if (product) {
        product.quantity++;
    } else {
        cart.push({ name, price, img, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount() {
    document.getElementById("cartCount").innerText = `(${cart.length})`;
}
updateCartCount();

document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("menu").classList.toggle("show");
});

document.getElementById("loginBtn").addEventListener("click", () => {
  window.location.href = "login.html";
});

document.getElementById("signupBtn").addEventListener("click", () => {
  window.location.href = "signup.html";
});

let cartCount = 0;

const buttons = document.querySelectorAll(".addToCartBtn");
const cartDisplay = document.getElementById("cartCount");

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    cartCount++;
    cartDisplay.innerText = `(${cartCount})`;
  });
});
document.getElementById("year").textContent = new Date().getFullYear();
