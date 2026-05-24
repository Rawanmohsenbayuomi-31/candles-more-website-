// =========================
// NAVBAR SCROLL EFFECT
// =========================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){

        navbar.style.background = "white";
        navbar.style.boxShadow = "0 5px 20px rgba(0,0,0,.08)";
        navbar.style.padding = "15px 0";

    }else{

        navbar.style.background = "transparent";
        navbar.style.boxShadow = "none";
        navbar.style.padding = "25px 0";
    }

});

// =========================
// SHOP NOW BUTTON
// =========================

const shopBtns = document.querySelectorAll(".shop-btn");

shopBtns.forEach(btn => {

    btn.addEventListener("click", () => {

        window.location.href = "#products";

    });

});

// =========================
// ABOUT BUTTONS
// =========================

const aboutBtns = document.querySelectorAll(".about-btn");

aboutBtns.forEach(btn => {

    btn.addEventListener("click", () => {

        window.location.href = "#products";

    });

});

// =========================
// CLOSE MOBILE MENU
// =========================

const navLinks =
document.querySelectorAll(".nav-link");

const menu =
document.querySelector(".navbar-collapse");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        const bsCollapse =
        new bootstrap.Collapse(menu, {

            toggle: false
        });

        bsCollapse.hide();

    });

});

// =========================
// Smooth Scroll
// =========================

const links = document.querySelectorAll('.nav-link');

links.forEach(link => {
  link.addEventListener('click', function(e){
    e.preventDefault();

    const id = this.getAttribute('href');

    document.querySelector(id).scrollIntoView({
      behavior: 'smooth'
    });
  });
});
// =========================
// CART FUNCTIONALITY
// =========================

let cart = 0;

const cartBtns = document.querySelectorAll('.add-cart');
const cartCount = document.getElementById('cartCount');

cartBtns.forEach(btn => {

    btn.addEventListener('click', () => {

        cart++;

        cartCount.innerText = cart;

        btn.innerText = 'Done';

        setTimeout(() => {
            btn.innerText = 'Add To Cart';
        },1000);

    });

});