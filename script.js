function goTo(page) {
  window.location.href = page;
}

// Store canteen selection
function selectCanteen(name) {
  localStorage.setItem("selectedCanteen", name);
  goTo("menu.html");
}

// Menu items for each canteen
const menus = {
  RK: [
    { name: "Veg Biriyani", price: 80, img: "https://wallpapers.com/images/hd/colorful-vegetable-biryani-dish-7iy413ch73lgcd67-2.jpg" },
    { name: "Curd Rice", price: 50, img: "https://1.bp.blogspot.com/-JRMhGWndfN4/WPVyE6krCAI/AAAAAAAAAug/9Gu5dV2wZmcvkLmw8KpjyjTslIylRyNHACLcB/w1200-h630-p-k-no-nu/curd-rice.jpg" },
    { name: "chicken Noodles", price: 90, img: "https://i.ytimg.com/vi/IMUV9RRUczo/maxresdefault.jpg" },
    { name: "Dosa", price: 45, img: "https://vismaifood.com/storage/app/uploads/public/39b/c7d/3bf/thumb__1200_0_0_0_auto.jpg" },
    { name: "Shawarma Roll", price: 85, img: "https://www.thedailymeal.com/img/gallery/what-a-beginner-needs-to-know-about-ordering-shawarma/l-intro-1681948540.jpg" },
    { name: "Sambar Rice", price: 60, img: "https://i.ytimg.com/vi/DVpPO_grg4Y/maxresdefault.jpg" }
  ],
  UCC: [
    { name: "Chicken Biryani", price: 100, img: "https://recipesofhome.com/wp-content/uploads/2020/06/chicken-biryani-recipe.jpg" },
    { name: "Parotta & Kurma", price: 80, img: "https://b.zmtcdn.com/data/pictures/chains/6/20558866/326b3c60219d3ea2dee9f513fceaf095.jpg" },
    { name: "Chicken Fried Rice", price: 90, img: "https://www.kannammacooks.com/wp-content/uploads/street-style-chicken-rice-recipe-1-3.jpg" },
    { name: "Egg Fried Rice", price: 80, img: "https://www.kitchensanctuary.com/wp-content/uploads/2020/04/Chicken-Fried-Rice-square-FS-.jpg" },
    { name: "Grill Chicken", price: 150, img: "https://wallpaperaccess.com/full/3216363.jpg" },
    { name: "chicken 65", price: 70, img: "https://i.pinimg.com/originals/6c/ba/f9/6cbaf9733860bbecbab77bb998dcdd3a.jpg" }
  ],
  Annalakshmi: [
    { name: "Naan & Paneer Butter Masala", price: 100, img: "https://media-cdn.tripadvisor.com/media/photo-m/1280/1a/54/fd/77/paneer-butter-masala.jpg" },
    { name: "Chapathi Set", price: 60, img: "https://assets.tmecosys.com/image/upload/t_web767x639/img/recipe/ras/Assets/A918D127-A941-4270-939F-F6A52D39BE38/Derivates/62390dae-6942-4893-8251-a9bb4334533f.jpg" },
    { name: "Idli Set", price: 40, img: "https://tse4.mm.bing.net/th/id/OIP.-6J1r79bNCwj6bTwNPnkgQHaFj?pid=Api&P=0&h=180" },
    { name: "Veg Pulao", price: 80, img: "https://tse2.mm.bing.net/th/id/OIP.9HPyWxkrVTyFiESuJpfh8AHaEK?pid=Api&P=0&h=180" },
    { name: "Masala Dosa", price: 70, img: "https://tse3.mm.bing.net/th/id/OIP.ceIHyWwkiz5frRtQxfZy8AHaJQ?pid=Api&P=0&h=180" },
    { name: "veg Meals", price: 130, img: "https://tse1.mm.bing.net/th/id/OIP.OM5I_cWOsvBMIKJrFYoDDgHaFp?pid=Api&P=0&h=180" }
  ]
};

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Display Menu Items based on Canteen
if (document.getElementById("menuList")) {
  const canteen = localStorage.getItem("selectedCanteen");
  const menuDiv = document.getElementById("menuList");

  if (!canteen) {
    menuDiv.innerHTML = "<p>No canteen selected!</p>";
  } else {
    const items = menus[canteen];
    document.querySelector(".page-title").textContent = `${canteen} Menu`;
    items.forEach(item => {
      const div = document.createElement("div");
      div.className = "menu-item";
      div.innerHTML = `
        <img src="${item.img}" alt="${item.name}">
        <h4>${item.name}</h4>
        <p>₹${item.price}</p>
        <button class="add-btn" onclick="addToCart('${item.name}', ${item.price})">Add to Cart</button>
      `;
      menuDiv.appendChild(div);
    });
  }
}

// Add to Cart
function addToCart(name, price) {
  cart.push({ name, price });
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(`${name} added to cart!`);
}

// Cart Page Display
if (document.getElementById("cartItems")) {
  const cartDiv = document.getElementById("cartItems");
  const items = JSON.parse(localStorage.getItem("cart")) || [];
  if (items.length === 0) {
    cartDiv.innerHTML = "<p>Your cart is empty!</p>";
  } else {
    items.forEach(i => {
      const p = document.createElement("p");
      p.textContent = `${i.name} - ₹${i.price}`;
      cartDiv.appendChild(p);
    });
    const total = items.reduce((sum, i) => sum + i.price, 0);
    const totalP = document.createElement("h3");
    totalP.textContent = `Total: ₹${total}`;
    cartDiv.appendChild(totalP);
  }
}

// Place Order (Fake SMS)
function placeOrder() {
  const email = document.getElementById("email").value;
  if (!email) {
    alert("Please enter your email!");
    return;
  }

  document.getElementById("message").textContent =
    "Order placed successfully! A confirmation SMS has been sent 📩";

  // Clear cart
  localStorage.removeItem("cart");
}

