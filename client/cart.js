async function loadCart() {

    const res =
      await fetch(
        "http://localhost:5000/cart"
      );

    const cartItems =
      await res.json();

    const cartDiv =
      document.getElementById(
        "cartItems"
      );

    cartDiv.innerHTML = "";

    cartItems.forEach((item) => {

        cartDiv.innerHTML += `

        <div class="cart-item">

            <img
              src="${
                item.productId.imageUrl
              }"

              alt="${
                item.productId.name
              }"

              class="product-image"
            >

            <h2>
              ${item.productId.name}
            </h2>

            <p>
              ${
                item.productId.description
              }
            </p>

            <p class="price">
              ₹${item.productId.price}
            </p>

            <div class="qty-box">
              <button class="qty-btn" data-action="decrement" data-id="${item._id}">-</button>
              <span>${item.quantity}</span>
              <button class="qty-btn" data-action="increment" data-id="${item._id}">+</button>
            </div>
            <span class="remove-btn" data-id="${item._id}">  <img id="delete" src="/client/image/delete.svg" alt="Delete"></span>
        </div>
        `;
    });
}
async function calculateTotal() {
  const res = await fetch("http://localhost:5000/cart");
  const cartItems = await res.json();
  totalAmount = cartItems.reduce((total, item) => {
    return total + item.productId.price*item.quantity;
  }, 0);

  document.querySelector(".amount").innerHTML = `Rs.${totalAmount}`;
}

let totalAmount = 0;

async function updateCartQuantity(id, change) {
  await fetch(`http://localhost:5000/cart/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ quantityChange: change })
  });
}

calculateTotal();
loadCart();

document.addEventListener("click", async (e) => {
  const qtyButton = e.target.closest("button.qty-btn");
  if (qtyButton) {
    const id = qtyButton.dataset.id;
    const action = qtyButton.dataset.action;
    const change = action === "increment" ? 1 : -1;

    await updateCartQuantity(id, change);
    calculateTotal();
    loadCart();
    return;
  }

  if (e.target.id === "delete") {
    const id = e.target.parentElement.getAttribute("data-id");
    await fetch(`http://localhost:5000/cart/${id}`, {
      method: "DELETE"
    });
    calculateTotal();
    loadCart();
  }
});

