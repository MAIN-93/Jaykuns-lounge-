// ==========================================
// JAYKUNS LOUNGE
// MAIN JAVASCRIPT
// ==========================================

// ==========================================
// 1. MOBILE NAVIGATION MENU
// ==========================================

const menuToggle = document.getElementById(“menu-toggle”);
const navbar = document.getElementById(“navbar”);

if (menuToggle && navbar) {

menuToggle.addEventListener("click", function () {
    navbar.classList.toggle("active");
    const icon = menuToggle.querySelector("i");
    if (navbar.classList.contains("active")) {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-times");
    } else {
        icon.classList.remove("fa-times");
        icon.classList.add("fa-bars");
    }
});
// Close menu when a link is clicked
const navLinks = navbar.querySelectorAll("a");
navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        navbar.classList.remove("active");
        const icon = menuToggle.querySelector("i");
        icon.classList.remove("fa-times");
        icon.classList.add("fa-bars");
    });
});

}

// ==========================================
// 2. BOOKING FORM
// ==========================================

const bookingForm = document.getElementById(“booking-form”);

// HOTEL WHATSAPP NUMBER

const hotelWhatsApp = “2349136609908”;

if (bookingForm) {

const checkin = document.getElementById("checkin");
const checkout = document.getElementById("checkout");
// ======================================
// 3. SET MINIMUM CHECK-IN DATE
// ======================================
const today = new Date();
const todayString = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
].join("-");
checkin.min = todayString;
checkout.min = todayString;
// ======================================
// 4. CHECK-IN AND CHECK-OUT VALIDATION
// ======================================
checkin.addEventListener("change", function () {
    checkout.min = checkin.value;
    if (
        checkout.value &&
        checkout.value <= checkin.value
    ) {
        checkout.value = "";
    }
});
checkout.addEventListener("change", function () {
    if (
        checkin.value &&
        checkout.value <= checkin.value
    ) {
        alert("Check-out date must be after check-in date.");
        checkout.value = "";
    }
});
// ======================================
// 5. SUBMIT BOOKING REQUEST
// ======================================
bookingForm.addEventListener("submit", function (event) {
    event.preventDefault();
    // GET CUSTOMER INFORMATION
    const fullname = document.getElementById("fullname").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const email = document.getElementById("email").value.trim();
    const checkinDate = checkin.value;
    const checkoutDate = checkout.value;
    const room = document.getElementById("room").value;
    const guests = document.getElementById("guests").value;
    const message = document.getElementById("message").value.trim();
    // ==================================
    // VALIDATE INFORMATION
    // ==================================
    if (
        !fullname ||
        !phone ||
        !checkinDate ||
        !checkoutDate ||
        !room ||
        !guests
    ) {
        alert("Please complete all required fields.");
        return;
    }
    if (checkoutDate <= checkinDate) {
        alert("Please select a valid check-out date.");
        return;
    }
    // ==================================
    // FORMAT DATES
    // ==================================
    const formattedCheckin = new Date(
        checkinDate + "T00:00:00"
    ).toLocaleDateString("en-NG", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });
    const formattedCheckout = new Date(
        checkoutDate + "T00:00:00"
    ).toLocaleDateString("en-NG", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });
    // ==================================
    // CALCULATE NUMBER OF NIGHTS
    // ==================================
    const firstDate = new Date(checkinDate + "T00:00:00");
    const lastDate = new Date(checkoutDate + "T00:00:00");
    const nights = Math.round(
        (lastDate - firstDate) / (1000 * 60 * 60 * 24)
    );
    // ==================================
    // CREATE WHATSAPP BOOKING MESSAGE
    // ==================================
    const bookingMessage =

`HELLO JAYKUNS LOUNGE,

I would like to make a room reservation.

CUSTOMER DETAILS

Full Name: ${fullname}

Phone Number: ${phone}

Email: ${email || “Not provided”}

BOOKING DETAILS

Room Category: ${room}

Check-in Date: ${formattedCheckin}

Check-out Date: ${formattedCheckout}

Number of Nights: ${nights}

Number of Guests: ${guests}

Additional Information:
${message || “None”}

Please confirm room availability and the applicable price.

Thank you.

JAYKUNS LOUNGE WEBSITE RESERVATION`;

    // ==================================
    // OPEN WHATSAPP
    // ==================================
    const whatsappURL =
        "https://wa.me/" +
        hotelWhatsApp +
        "?text=" +
        encodeURIComponent(bookingMessage);
    window.open(
        whatsappURL,
        "_blank",
        "noopener,noreferrer"
    );
});

}

// ==========================================
// 6. FOOTER CURRENT YEAR
// ==========================================

const footerYear = document.querySelector(”.footer-bottom p”);

if (footerYear) {

footerYear.innerHTML =
    `&copy; ${new Date().getFullYear()} Jaykuns Lounge. All Rights Reserved.`;

}

// ==========================================
// 7. CONSOLE MESSAGE
// ==========================================

console.log(“Jaykuns Lounge Website Loaded Successfully.”);
