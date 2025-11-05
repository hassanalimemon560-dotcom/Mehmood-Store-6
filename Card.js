let cart = JSON.parse(localStorage.getItem("cart")) || [];

  function updateCartUI() {
    let container = document.getElementById("cartItems");
    let totalPrice = 0;
    container.innerHTML = "";

    cart.forEach((item, index) => {
      totalPrice +=item.price * item.quantity;
      container.innerHTML += `
        <div class="item">
          <img src="${item.img}">
          <p>${item.name}</p>
          <p>Rs. ${500}</p>
          <div class="qty-controls">
            <button onclick="changeQty(${index}, 'minus')">-</button>
            <span> ${item.quantity} </span>
            <button onclick="changeQty(${index}, 'plus')">+</button>
          </div>
        </div>`;
    });

    document.getElementById("totalPrice").innerText = totalPrice;
    localStorage.setItem("cart", JSON.stringify(cart));
  }

  function changeQty(index, type) {
    if (type === "plus") cart[index].quantity++;
    else cart[index].quantity--;

    if (cart[index].quantity <= 0) cart.splice(index, 1);
    updateCartUI();
  }

  updateCartUI();