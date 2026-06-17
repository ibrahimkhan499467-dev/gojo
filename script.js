// ===========================
// MOBILE MENU
// ===========================

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });
}


// ===========================
// SMOOTH SCROLL
// ===========================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            e.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});


// ===========================
// CART COUNTER
// ===========================

let cartCount = 0;

const cartCounter = document.getElementById("cartCount");

document.querySelectorAll(".add-cart").forEach(button => {

    button.addEventListener("click", () => {

        cartCount++;

        if (cartCounter) {
            cartCounter.innerText = cartCount;
        }

        alert("Product added to cart!");

    });

});


// ===========================
// SCROLL ANIMATION
// ===========================

const revealElements = document.querySelectorAll(
    ".card, .blog-card, .service-card, .category-card, .info-card"
);

function revealOnScroll() {

    revealElements.forEach(element => {

        const elementTop = element.getBoundingClientRect().top;

        if (elementTop < window.innerHeight - 100) {
            element.classList.add("show");
        }

    });

}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();


// ===========================
// COUNTER ANIMATION
// ===========================

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

    const updateCounter = () => {

        const target = +counter.dataset.target;

        const count = +counter.innerText;

        const increment = Math.ceil(target / 100);

        if (count < target) {

            counter.innerText = count + increment;

            setTimeout(updateCounter, 20);

        } else {

            counter.innerText = target;

        }

    };

    updateCounter();

});


// ===========================
// PRODUCT SEARCH
// ===========================

const searchInput = document.getElementById("searchInput");

if (searchInput) {

    searchInput.addEventListener("keyup", () => {

        const value = searchInput.value.toLowerCase();

        document.querySelectorAll(".product-card").forEach(card => {

            const title =
                card.querySelector("h3").innerText.toLowerCase();

            card.style.display =
                title.includes(value) ? "block" : "none";

        });

    });

}


// ===========================
// PRODUCT FILTER
// ===========================

const categoryFilter =
    document.getElementById("categoryFilter");

if (categoryFilter) {

    categoryFilter.addEventListener("change", () => {

        const value = categoryFilter.value;

        document.querySelectorAll(".product-card")
            .forEach(card => {

                if (
                    value === "all" ||
                    card.dataset.category === value
                ) {

                    card.style.display = "block";

                } else {

                    card.style.display = "none";

                }

            });

    });

}


// ===========================
// GALLERY LIGHTBOX
// ===========================

const galleryImages =
    document.querySelectorAll(".gallery-item img");

const lightbox =
    document.querySelector(".lightbox");

const lightboxImg =
    document.getElementById("lightboxImg");

const closeLightbox =
    document.querySelector(".close-lightbox");

galleryImages.forEach(img => {

    img.addEventListener("click", () => {

        if (lightbox && lightboxImg) {

            lightbox.style.display = "flex";
            lightboxImg.src = img.src;

        }

    });

});

if (closeLightbox) {

    closeLightbox.addEventListener("click", () => {

        lightbox.style.display = "none";

    });

}

if (lightbox) {

    lightbox.addEventListener("click", (e) => {

        if (e.target === lightbox) {

            lightbox.style.display = "none";

        }

    });

}


// ===========================
// CONTACT FORM VALIDATION
// ===========================

const contactForm =
    document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const name =
            document.getElementById("name").value.trim();

        const email =
            document.getElementById("email").value.trim();

        const phone =
            document.getElementById("phone").value.trim();

        const message =
            document.getElementById("message").value.trim();

        if (
            name === "" ||
            email === "" ||
            phone === "" ||
            message === ""
        ) {

            alert("Please fill all fields.");
            return;

        }

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            alert("Please enter a valid email.");
            return;

        }

        alert("Message Sent Successfully!");

        contactForm.reset();

    });

}


// ===========================
// CART TOTAL CALCULATION
// ===========================

function updateTotal() {

    let total = 0;

    document.querySelectorAll(".cart-item").forEach(item => {

        const price =
            parseInt(
                item.querySelector(".item-price").dataset.price
            );

        const qty =
            parseInt(
                item.querySelector(".qty").innerText
            );

        total += price * qty;

    });

    const totalPriceElement = document.getElementById("totalPrice");

if (totalPriceElement) {
    totalPriceElement.innerText = "$" + total;
}
}

document.querySelectorAll(".plus").forEach(btn => {

    btn.addEventListener("click", () => {

        let qty =
            btn.parentElement.querySelector(".qty");

        qty.innerText =
            parseInt(qty.innerText) + 1;

        updateTotal();
    });

});

document.querySelectorAll(".minus").forEach(btn => {

    btn.addEventListener("click", () => {

        let qty =
            btn.parentElement.querySelector(".qty");

        if (parseInt(qty.innerText) > 1) {

            qty.innerText =
                parseInt(qty.innerText) - 1;

            updateTotal();
        }

    });

});

document.querySelectorAll(".remove-btn").forEach(btn => {

    btn.addEventListener("click", () => {

        btn.closest(".cart-item").remove();

        updateTotal();
    });

});

updateTotal();

// ===========================
// QUANTITY BUTTONS
// ===========================

document.querySelectorAll(".plus")
    .forEach(btn => {

        btn.addEventListener("click", () => {

            const qty =
                btn.parentElement.querySelector(".qty");

            qty.innerText =
                parseInt(qty.innerText) + 1;

            updateTotal();

        });

    });

document.querySelectorAll(".minus")
    .forEach(btn => {

        btn.addEventListener("click", () => {

            const qty =
                btn.parentElement.querySelector(".qty");

            if (parseInt(qty.innerText) > 1) {

                qty.innerText =
                    parseInt(qty.innerText) - 1;

                updateTotal();

            }

        });

    });


// ===========================
// REMOVE CART ITEM
// ===========================

document.querySelectorAll(".remove-btn")
    .forEach(btn => {

        btn.addEventListener("click", () => {

            btn.closest(".cart-item").remove();

            updateTotal();

        });

    });


// ===========================
// INITIAL CART TOTAL
// ===========================

updateTotal();


// ===========================
// NEWSLETTER SUBSCRIBE
// ===========================

const newsletterForm =
document.getElementById("newsletterForm");

if(newsletterForm){

    newsletterForm.addEventListener("submit", function(e){

        e.preventDefault();

        const emailInput =
        document.getElementById("newsletterEmail");

        const email =
        emailInput.value.trim();

        const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        // Empty Field

        if(email === ""){

            emailInput.style.border =
            "2px solid red";

            alert("Please enter your email address.");

            return;
        }

        // Invalid Email

        if(!emailPattern.test(email)){

            emailInput.style.border =
            "2px solid red";

            alert("Please enter a valid email address.");

            return;
        }

        // Success Effect

        emailInput.style.border =
        "2px solid green";

        const button =
        newsletterForm.querySelector("button");

        button.innerText =
        "Subscribed ✓";

        button.style.background =
        "green";

        alert(
        "Thank you for subscribing to Elite Furnishings Newsletter!"
        );

        setTimeout(()=>{

            newsletterForm.reset();

            button.innerText =
            "Subscribe";

            button.style.background =
            "#d4a373";

            emailInput.style.border =
            "none";

        },2000);

    });

}