const products = [
  {name:"Vintage Love Letter",category:"Keepsakes",price:199,description:"A handwritten-style letter for a timeless surprise.",image:"https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=700&q=80"},
  {name:"Personalised Mug",category:"Keepsakes",price:249,description:"Add a name, photo or little message to make it yours.",image:"https://images.unsplash.com/photo-1514228742587-6b1558f8219e?auto=format&fit=crop&w=700&q=80"},
  {name:"Printed T-Shirt",category:"Wearables",price:499,description:"A fun printed tee made for their everyday style.",image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=80"},
  {name:"Everyday Jewellery",category:"Accessories",price:299,description:"A delicate little accessory for a thoughtful gift.",image:"https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=700&q=80"},
  {name:"Cute Mini Toy",category:"Fun",price:179,description:"A cheerful companion for a little moment of joy.",image:"https://images.unsplash.com/photo-1559454403-b8fb88521f11?auto=format&fit=crop&w=700&q=80"},
  {name:"Personalised Photo Frame",category:"Keepsakes",price:349,description:"Keep a favourite memory close with a custom frame.",image:"https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=700&q=80"},
  {name:"Style Accessories Set",category:"Accessories",price:399,description:"Small finishing touches selected to match their vibe.",image:"https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?auto=format&fit=crop&w=700&q=80"},
  {name:"Soft Pastel Dress",category:"Wearables",price:799,description:"A pretty wardrobe pick for a special celebration.",image:"https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=700&q=80"}
];

let cart = [];
const productGrid = document.getElementById("productGrid");
const cartCount = document.getElementById("cartCount");
const cartMessage = document.getElementById("cartMessage");
const selectedSummary = document.getElementById("selectedSummary");

function renderProducts(category = "All") {
  productGrid.innerHTML = "";
  const visibleProducts = category === "All" ? products : products.filter(product => product.category === category);
  visibleProducts.forEach(product => {
    const card = document.createElement("article");
    card.className = "product-card";
    card.innerHTML = `
      <div class="product-image"><img src="${product.image}" alt="${product.name}" loading="lazy"></div>
      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="product-bottom"><span class="price">₹${product.price}</span>
        <button class="add-btn" type="button" data-product="${product.name}">Add to hamper +</button></div>
      </div>`;
    productGrid.appendChild(card);
  });
}

function updateCart() {
  cartCount.textContent = cart.length;
  selectedSummary.textContent = cart.length
    ? `Selected gifts: ${cart.map(item => item.name).join(", ")} | Items: ${cart.length} | Gift total: ₹${cart.reduce((sum, item) => sum + item.price, 0)}`
    : "Your selected gifts will appear here.";
}

productGrid.addEventListener("click", event => {
  const button = event.target.closest(".add-btn");
  if (!button) return;
  const product = products.find(item => item.name === button.dataset.product);
  if (!product) return;
  cart.push(product);
  updateCart();
  cartMessage.textContent = `${product.name} added to your hamper! You have ${cart.length} gift(s) selected.`;
});

document.getElementById("filterButtons").addEventListener("click", event => {
  const button = event.target.closest(".filter-btn");
  if (!button) return;
  document.querySelectorAll(".filter-btn").forEach(item => item.classList.remove("active"));
  button.classList.add("active");
  renderProducts(button.dataset.filter);
});

const hour = new Date().getHours();
const greeting = hour < 12 ? "GOOD MORNING — A LITTLE JOY, BEAUTIFULLY WRAPPED" :
  hour < 17 ? "GOOD AFTERNOON — FIND A GIFT THAT FEELS JUST RIGHT" :
  "GOOD EVENING — MAKE SOMEONE'S DAY WITH MIORA";
document.getElementById("greeting").textContent = greeting;
document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  document.getElementById("themeToggle").textContent = document.body.classList.contains("dark") ? "☀" : "☾";
});

const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 300);
});
backToTop.addEventListener("click", () => window.scrollTo({top:0,behavior:"smooth"}));

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
});
navLinks.addEventListener("click", event => {
  if (event.target.tagName === "A") {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});

document.querySelectorAll(".external-link").forEach(link => {
  link.addEventListener("click", event => {
    const confirmed = confirm(`Open ${link.textContent.trim()}?`);
    if (!confirmed) event.preventDefault();
  });
});

document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  let valid = true;

  document.getElementById("nameError").textContent = "";
  document.getElementById("emailError").textContent = "";
  document.getElementById("messageError").textContent = "";
  document.getElementById("formStatus").textContent = "";

  if (name.length < 3) {
    document.getElementById("nameError").textContent = "Please enter at least 3 characters.";
    valid = false;
  }
  if (!emailPattern.test(email)) {
    document.getElementById("emailError").textContent = "Please enter a valid email address.";
    valid = false;
  }
  if (message.length < 10) {
    document.getElementById("messageError").textContent = "Message must be at least 10 characters.";
    valid = false;
  }
  if (valid) {
    document.getElementById("formStatus").textContent = "Thank you! Your demo enquiry is ready. No real order has been placed.";
    event.target.reset();
  }
});

document.getElementById("hamperForm").addEventListener("submit", event => {
  event.preventDefault();
  const occasion = document.getElementById("occasion").value;
  const wrap = document.getElementById("wrapStyle").value;
  const note = document.getElementById("giftNote").value.trim();
  if (!occasion || !wrap) {
    alert("Please choose an occasion and a packaging style.");
    return;
  }
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  alert(`Your MIORA hamper enquiry\\nOccasion: ${occasion}\\nPackaging: ${wrap}\\nGifts: ${cart.length}\\nGift total: ₹${total}\\nMessage: ${note || "No extra instructions"}\\n\\nThis is a demo only — no order or payment was made.`);
});

renderProducts();
updateCart();
document.addEventListener("DOMContentLoaded", function() {

    // Select HTML elements
    const aboutBtn = document.getElementById("aboutBtn");
    const personalizeBtn = document.getElementById("personalizeBtn");
    const clearBtn = document.getElementById("clearBtn");
    const message = document.getElementById("personalMessage");

    // About MIORA button
    aboutBtn.addEventListener("click", function() {
        alert("MIORA brings all your favourite gifts together in one place!");
    });

    // Personalize Gift button
    personalizeBtn.addEventListener("click", function() {

        let visitorName = prompt("Enter your name:");

        if (visitorName === null) {
            return;
        }

        if (visitorName.trim() === "") {
            alert("Please enter your name!");
            return;
        }

        let choice = confirm("Would you like to personalize your gift?");

        if (choice) {
            message.textContent = "Hello " + visitorName +
                "! Let's create a beautiful gift with MIORA.";
        } else {
            message.textContent = "Explore our beautiful gifts at MIORA!";
        }

    });

    // Clear Message button
    clearBtn.addEventListener("click", function() {

        let choice = confirm("Are you sure you want to clear the message?");

        if (choice) {
            message.textContent = "";
        }

    });

});