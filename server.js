const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

let foods = [
  { id: 1, name: "Chicken Rice", price: 18, category: "Lunch" },
  { id: 2, name: "Beef Noodles", price: 22, category: "Dinner" },
  { id: 3, name: "Vegetable Soup", price: 12, category: "Healthy" }
];

let orders = [];

app.get("/api/foods", (req, res) => {
  res.json(foods);
});

app.post("/api/foods", (req, res) => {
  const { name, price, category } = req.body;

  if (!name || !price || !category) {
    return res.status(400).json({ message: "name, price, and category are required" });
  }

  const food = {
    id: Date.now(),
    name,
    price: Number(price),
    category
  };

  foods.push(food);
  res.status(201).json(food);
});

app.get("/api/orders", (req, res) => {
  res.json(orders);
});

app.post("/api/orders", (req, res) => {
  const { studentName, studentId, foodId, quantity } = req.body;
  const food = foods.find(item => item.id === Number(foodId));

  if (!studentName || !studentId || !food || !quantity) {
    return res.status(400).json({ message: "Invalid order information" });
  }

  const order = {
    id: Date.now(),
    studentName,
    studentId,
    food,
    quantity: Number(quantity),
    total: food.price * Number(quantity),
    status: "Pending",
    createdAt: new Date().toISOString()
  };

  orders.push(order);
  res.status(201).json(order);
});

app.patch("/api/orders/:id/status", (req, res) => {
  const order = orders.find(item => item.id === Number(req.params.id));

  if (!order) {
    return res.status(404).json({ message: "Order not found" });
  }

  order.status = req.body.status || order.status;
  res.json(order);
});

app.listen(PORT, () => {
  console.log(`Campus Catering Delivery System running on http://localhost:${PORT}`);
});
