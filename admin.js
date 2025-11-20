document.getElementById("notifyBtn").addEventListener("click", async () => {
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;

  if (!email || !phone) {
    alert("Please enter both email and phone number!");
    return;
  }

  const response = await fetch("http://localhost:5000/api/order-ready", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, phone }),
  });

  const data = await response.json();
  alert(data.message);
});
