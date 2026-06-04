const params = new URLSearchParams(window.location.search);
const productId = params.get("id");

async function fetchProductDetails() {
    const res = await fetch(`http://localhost:5000/products/${productId}`);
    if (!res.ok) {
      document.getElementById("product-detail").innerHTML = "<p class='error'>Unable to load product details.</p>";
      return;
    }
    const product = await res.json();

    const productDetailsDiv = document.getElementById("product-detail");
    productDetailsDiv.innerHTML = `
    <div class="product-detail-grid">
      <div class="product-detail-image">
        <img src="${product.imageUrl || 'https://via.placeholder.com/600x600?text=No+Image'}" alt="${product.name}" />
      </div>
      <div class="product-detail-info">
        <div class="product-badge">Featured</div>
        <h1>${product.name}</h1>
        <p class="product-price">₹${product.price.toFixed(2)}</p>
        <p class="product-preview">${product.description}</p>
        <div class="product-actions">
          <button class="primary-btn" onclick="addToCart('${product._id}', this)">Add to Cart</button>
          <button class="secondary-btn" onclick="window.location.href='cart.html'">Buy Now</button>
        </div>
        <div class="product-details-block">
          <h3>Product Details</h3>
          <p>${product.description}</p>
        </div>
      </div>
    </div>
`;



}


fetchProductDetails();