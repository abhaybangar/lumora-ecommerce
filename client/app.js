

async function loadProducts() {
    

    const res = await fetch("http://localhost:5000/products")

    const data = await res.json();

    const productDiv = document.getElementById("products");
    productDiv.innerHTML = ""

    data.forEach(product => {
       productDiv.innerHTML += `
    <div class="product-card" data-id="${product._id}">

        <img
          src="${
            product.imageUrl ||
            "https://via.placeholder.com/250x180"
          }"
          alt="${product.name}"
          class="product-image"
        >

        <h2>${product.name}</h2>

        <p>${product.description}</p>

        <p class="price">₹${product.price}</p>

        <button onclick="addToCart('${product._id}', this)" class="add-to-cart-btn">
            Add to Cart
        </button>

    </div>
`;
    
    });

}



cartBtn = document.getElementById("cart-btn");
cartBtn.addEventListener("click", () => {
   
    window.location.href = "cart.html";
    
}
)


async function addToCart(productId, button) {
    
    button.disabled = true;
    const res = await fetch("http://localhost:5000/cart", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ productId })
    });
    

    if (res.ok) {
        button.classList.add("added");
        button.textContent = "Product Added";

        setTimeout(() => {
            button.classList.remove("added");
            button.textContent = "Add to Cart";
            button.disabled = false;
        }, 500);
    } else {
        button.disabled = false;
    }
    cartNumber()
}


async function cartNumber() {
    const res = await fetch("http://localhost:5000/cart");
    const cartItems = await res.json();
    const cartCount = document.getElementById("cart-count");
    cartCount.textContent = cartItems.length;
    loadProducts()
}

let product = document.getElementById("products");
product.addEventListener("click", (e) => {

    const card =
      e.target.closest(".product-card");

    if (!card) return;

    const productId =
      card.getAttribute("data-id");

    window.location.href =
      `productDetails.html?id=${productId}`;
});

const productsContainer = document.getElementById("products");
if (productsContainer) {
  loadProducts();
}
cartNumber();
