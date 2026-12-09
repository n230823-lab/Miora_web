// WELCOME MESSAGE
window.addEventListener("load", function () {
    alert("Welcome to MIORA! Make every moment special.");
});

// CURRENT YEAR
document.getElementById("year").textContent =
    new Date().getFullYear();


// PRODUCT DETAILS
const products = [
    {
        name: "Personalised Mug",
        category: "personalised",
        price: 299,
        image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Printed T-Shirt",
        category: "fashion",
        price: 599,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Gift Jewellery",
        category: "accessories",
        price: 799,
        image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Vintage Letters",
        category: "special",
        price: 199,
        image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Cute Teddy Bear",
        category: "special",
        price: 499,
        image: "https://images.unsplash.com/photo-1559454403-b8fb88521f11?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Fashion Handbag",
        category: "fashion",
        price: 899,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Personalised Photo Frame",
        category: "personalised",
        price: 399,
        image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Stylish Accessories",
        category: "accessories",
        price: 349,
        image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=80"
    }
];


// DISPLAY PRODUCTS
const productGrid = document.getElementById("productGrid");

function displayProducts(productList) {
    productGrid.innerHTML = "";

    productList.forEach(function (product) {
        const card = document.createElement("div");
        card.className = "product-card";

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">

            <div class="product-info">
                <h3>${product.name}</h3>
                <p>Make your gift extra special.</p>

                <div class="product-bottom">
                    <span class="product-price">₹${product.price}</span>

                    <button class="add-btn">Add +</button>
                </div>
            </div>
        `;

        card.querySelector(".add-btn").addEventListener("click", function () {
            addToCart(product.name);
        });

        productGrid.appendChild(card);
    });
}

displayProducts(products);


// ADD TO CART
let cartCount = 0;

function addToCart(productName) {
    cartCount++;

    document.getElementById("cartCount").textContent = cartCount;

    alert(productName + " added to your hamper!");
}


// FILTER PRODUCTS
const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {

        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const category = button.getAttribute("data-filter");

        if (category === "all") {
            displayProducts(products);
        } else {
            const filteredProducts = products.filter(function (product) {
                return product.category === category;
            });

            displayProducts(filteredProducts);
        }
    });
});


// CUSTOM HAMPER FORM
document.getElementById("hamperForm").addEventListener("submit", function (event) {
    event.preventDefault();

    const occasion = document.getElementById("occasion").value;
    const wrapping = document.getElementById("wrapping").value;
    const message = document.getElementById("giftMessage").value.trim();

    if (occasion === "" || wrapping === "") {
        alert("Please select an occasion and wrapping style.");
        return;
    }

    alert(
        "Your hamper preferences are ready!\n" +
        "Occasion: " + occasion + "\n" +
        "Wrapping: " + wrapping + "\n" +
        "Message: " + (message || "No message added") +
        "\n\nThis is a demo. No actual order has been placed."
    );

    this.reset();
});


// CONTACT FORM VALIDATION
document.getElementById("contactForm").addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name.length < 3) {
        alert("Name must contain at least 3 characters.");
        return;
    }

    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }

    if (message.length < 10) {
        alert("Message must contain at least 10 characters.");
        return;
    }

    alert("Thank you, " + name + "! Your message has been received.");

    this.reset();
});


// DARK AND LIGHT THEME
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeToggle.textContent = "☀️";
    } else {
        themeToggle.textContent = "🌙";
    }
});


// MOBILE MENU
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("show");
});

// CLOSE MOBILE MENU AFTER CLICKING A LINK
document.querySelectorAll(".nav-links a").forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("show");
    });
});


// BACK TO TOP BUTTON
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }
});

backToTop.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


// EXTERNAL LINK CONFIRMATION
document.querySelectorAll('a[href^="https://"]').forEach(function (link) {
    link.addEventListener("click", function (event) {
        const confirmVisit = confirm(
            "You are leaving the MIORA website. Do you want to continue?"
        );

        if (!confirmVisit) {
            event.preventDefault();
        }
    });
});