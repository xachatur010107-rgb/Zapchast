let count = localStorage.getItem("cartCount") || 0;

document.addEventListener("DOMContentLoaded", function() {
    updateCart();
});

function addToCart() {
    count++;
    localStorage.setItem("cartCount", count);
    updateCart();
    alert("Ավելացվեց զամբյուղ");
}

function updateCart() {
    let cartElements = document.querySelectorAll("#cart-count");
    cartElements.forEach(el => el.textContent = count);
}