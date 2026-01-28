const productsContainer = document.getElementById("products");
const cartCount = document.getElementById("cartCount");

let count = 0;

// Sample products
const productList = [
    { name: "Headphones", price: "₹1500", image: "https://picsum.photos/200?1" },
    { name: "Smart Watch", price: "₹2500", image: "https://picsum.photos/200?2" },
    { name: "Shoes", price: "₹3000", image: "https://picsum.photos/200?3" },
    { name: "Backpack", price: "₹1800", image: "https://picsum.photos/200?4" }
];

// Create products dynamically
productList.forEach(product => {
    const card = document.createElement("div");
    card.className = "product-card";

    card.innerHTML = `
        <img src="${product.image}">
        <h3>${product.name}</h3>
        <p>${product.price}</p>
        <button>Add to Cart</button>
    `;

    const button = card.querySelector("button");

    button.addEventListener("click", () => {
        if (button.textContent === "Add to Cart") {
            count++;
            cartCount.textContent = count;
            button.textContent = "Remove";
            button.classList.add("remove");
            alert(`${product.name} added to cart`);
        } else {
            count--;
            cartCount.textContent = count;
            button.textContent = "Add to Cart";
            button.classList.remove("remove");
        }
    });

    productsContainer.appendChild(card);
});
