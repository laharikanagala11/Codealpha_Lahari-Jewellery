// ====================
// CART STORAGE
// ====================

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ====================
// UPDATE CART COUNT
// ====================

function updateCartCount() {

    let cartCountElement = document.getElementById("cartCount");

    if (cartCountElement) {
        cartCountElement.innerText = cart.length;
    }
}

// ====================
// ADD TO CART
// ====================

function addToCart(name, price, image) {

    let existing = cart.find(item => item.name === name);

    if (existing) {

        existing.qty += 1;

    } else {

        cart.push({
            name: name,
            price: price,
            image: image,
            qty: 1
        });
    }

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    updateCartCount();

    alert(name + " Added To Cart Successfully!");
}
// ====================
// SHOP NOW BUTTON
// ====================

function scrollToProducts() {

    let womenSection =
    document.getElementById("womenProducts");

    if(womenSection){

        womenSection.scrollIntoView({
            behavior: "smooth"
        });
    }
}

// ====================
// SHOW WOMEN PRODUCTS
// ====================

function showWomen() {

    let women = document.getElementById("womenProducts");
    let men = document.getElementById("menProducts");

    if (women) women.style.display = "grid";
    if (men) men.style.display = "none";

    document.getElementById("womenBtn").classList.add("active-tab");
    document.getElementById("menBtn").classList.remove("active-tab");
}

// ====================
// SHOW MEN PRODUCTS
// ====================

function showMen() {

    let women = document.getElementById("womenProducts");
    let men = document.getElementById("menProducts");

    if (women) women.style.display = "none";
    if (men) men.style.display = "grid";

    document.getElementById("menBtn").classList.add("active-tab");
    document.getElementById("womenBtn").classList.remove("active-tab");
}

// ====================
// SEARCH PRODUCTS
// ====================

function searchProducts() {

    let input = document
        .getElementById("searchInput")
        .value
        .toLowerCase();

    let cards = document.querySelectorAll(".product-card");

    cards.forEach(function(card) {

        let title = card
            .querySelector("h3")
            .innerText
            .toLowerCase();

        if (title.includes(input)) {
            card.style.display = "";
        } else {
            card.style.display = "none";
        }
    });
}
function updateWishlistCount() {
    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    document.getElementById("wishlistCount").innerText = wishlist.length;
}

// ====================
// CLEAR CART
// ====================

function clearCart() {

    localStorage.removeItem("cart");

    cart = [];

    updateCartCount();

    alert("Cart Cleared!");
}

// ====================
// PAGE LOAD
// ====================

window.onload = function () {

    updateCartCount();

    let womenSection = document.getElementById("womenProducts");
    let menSection = document.getElementById("menProducts");

    if (womenSection) {
        womenSection.style.display = "grid";
    }

    if (menSection) {
        menSection.style.display = "none";
    }

    let womenBtn = document.getElementById("womenBtn");
    let menBtn = document.getElementById("menBtn");

    if (womenBtn) {
        womenBtn.classList.add("active-tab");
    }

    if (menBtn) {
        menBtn.classList.remove("active-tab");
    }
};
let wishlist =
JSON.parse(localStorage.getItem("wishlist")) || [];

function addToWishlist(name, price, image){

let exists = wishlist.find(
item => item.name === name
);

if(exists){

alert("❤️ Already In Wishlist");
return;

}

wishlist.push({

name:name,
price:price,
image:image

});

localStorage.setItem(
"wishlist",
JSON.stringify(wishlist)
);

alert("❤️ Added To Wishlist");

}
function buyNow(name,price,image){

let item = [{

name:name,
price:price,
image:image,
qty:1

}];

localStorage.setItem(
"checkoutItems",
JSON.stringify(item)
);

window.location.href =
"orders.html";

}
function toggleTheme(){

if(document.body.classList.contains("light")){

document.body.classList.remove("light");
localStorage.setItem("theme","dark");

}else{

document.body.classList.add("light");
localStorage.setItem("theme","light");

}

}
let savedTheme = localStorage.getItem("theme");

if(savedTheme === "light"){
document.body.classList.add("light");
}
window.onload = function(){

updateWishlistCount();

}
      //  CATEGORY FILTER
window.onload = function () {
    updateCartCount();
    let selectedCategory =
    localStorage.getItem("selectedCategory");
    if(selectedCategory){
        let cards =
        document.querySelectorAll(".product-card");
        cards.forEach(card => {
            let title =
            card.querySelector("h3")
            .innerText
            .toLowerCase();
            if(
                title.includes(
                    selectedCategory.toLowerCase()
                )
            ){
                card.style.display = "block";
            }
            else{
                card.style.display = "none";
            }
        });
        // WOMEN / MEN AUTO TAB
        if(
            selectedCategory === "Chain" ||
            selectedCategory === "Watch" ||
            selectedCategory === "Brooch" ||
            selectedCategory === "Cuff" ||
            selectedCategory === "Pendant Necklace"
        ){
            showMen();
        }
        else{
            showWomen();
        }
    }
};