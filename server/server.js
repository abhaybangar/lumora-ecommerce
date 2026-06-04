const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Product = require("./models/product");
const Cart = require('./models/cart');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI,)
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.log(err));


app.get('/', (req, res) => {
  res.send('API is running');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});


app.post("/products", async (req, res) => {
    try{
        const product = new Product(req.body);
        await product.save();

        res.json(product);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
})

app.get("/products", async (req, res) => {
  try {
    const products =
      await Product.find();

    res.json(products);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});


app.get("/products/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);  
    res.json(product);
  }
    catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


app.put("/products/:id", async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(product);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  } 
});

app.delete("/products/:id", async (req, res) => { 
  try {
    await product.findByIdAndDelete(req.params.id);
    res.json({ message: "Product deleted" });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
}); 

app.post("/cart", async (req, res) => {

  try {

    const { productId } = req.body;

    const existingItem =
      await Cart.findOne({ productId });

    if (existingItem) {

      existingItem.quantity += 1;

      await existingItem.save();

      return res.json(existingItem);
    }

    const cartItem =
      new Cart({
        productId,
        quantity: 1
      });

    await cartItem.save();

    res.json(cartItem);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
});
app.get("/cart", async (req, res) => {
  try {
    const cartItems = await Cart.find().populate('productId');
    res.json(cartItems);
  } catch (error) {
    res.status(500).json({ message: error.message });
    }
});

app.delete("/cart", async (req, res) => {
  try {

    await Cart.deleteMany({});

    res.json({
      message: "Cart cleared"
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

app.put("/cart/:id", async (req, res) => {
  try {
    const { quantityChange } = req.body;
    const cartItem = await Cart.findById(req.params.id);
    if (!cartItem) {
      return res.status(404).json({ message: "Cart item not found" });
    }

    cartItem.quantity = Math.max(1, cartItem.quantity + Number(quantityChange));
    await cartItem.save();

    res.json(cartItem);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.delete("/cart/:id", async (req, res) => {
  try {
    await Cart.findByIdAndDelete(req.params.id); 

    res.json({
      message: "Item removed from cart"
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});