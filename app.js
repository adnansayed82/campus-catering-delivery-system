async function loadFoods() {
  const response = await fetch("/api/foods");
  const foods = await response.json();

  document.getElementById("foods").innerHTML = foods.map(food => `
    <div class="item">
      <strong>ID: ${food.id}</strong> | ${food.name} | ${food.category} | ¥${food.price}
    </div>
  `).join("");
}

async function loadOrders() {
  const response = await fetch("/api/orders");
  const orders = await response.json();

  if (orders.length === 0) {
    document.getElementById("orders").innerHTML = "<p>No orders yet.</p>";
    return;
  }

  document.getElementById("orders").innerHTML = orders.map(order => `
    <div class="item">
      <strong>${order.studentName}</strong> ordered ${order.quantity} x ${order.food.name}
      <br>Total: ¥${order.total} | Status: ${order.status}
    </div>
  `).join("");
}

document.getElementById("orderForm").addEventListener("submit", async event => {
  event.preventDefault();

  const order = {
    studentName: document.getElementById("studentName").value,
    studentId: document.getElementById("studentId").value,
    foodId: document.getElementById("foodId").value,
    quantity: document.getElementById("quantity").value
  };

  const response = await fetch("/api/orders", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(order)
  });

  if (response.ok) {
    alert("Order placed successfully");
    event.target.reset();
    loadOrders();
  } else {
    alert("Failed to place order");
  }
});

loadFoods();
loadOrders();
