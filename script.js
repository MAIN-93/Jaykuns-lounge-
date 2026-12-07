// ==========================================
// JAYKUNS LOUNGE
// MAIN JAVASCRIPT + FIREBASE
// ==========================================

import { db } from "./firebase.js";

import {
    collection,
    addDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

// ==========================================
// 1. CONTACT DETAILS
// ==========================================

const hotelWhatsApp = "2349136609908";
const hotelEmail = "jakuns704@gmail.com";

// ==========================================
// 2. MOBILE NAVIGATION
// ==========================================

const menuToggle = document.getElementById("menu-toggle");
const navbar = document.getElementById("navbar");

if (menuToggle && navbar) {

    menuToggle.addEventListener("click", function () {

        navbar.classList.toggle("active");

        const icon = menuToggle.querySelector("i");

        if (icon) {
            icon.classList.toggle("fa-bars");
            icon.classList.toggle("fa-times");
        }

    });

    navbar.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            navbar.classList.remove("active");

            const icon = menuToggle.querySelector("i");

            if (icon) {
                icon.classList.remove("fa-times");
                icon.classList.add("fa-bars");
            }

        });

    });

}

// ==========================================
// 3. BOOKING FORM
// ==========================================

const bookingForm = document.getElementById("booking-form");

if (bookingForm) {

    const checkin = document.getElementById("checkin");
    const checkout = document.getElementById("checkout");

    // ======================================
    // SET MINIMUM BOOKING DATE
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
    // CHECK-IN / CHECK-OUT VALIDATION
    // ======================================

    checkin.addEventListener("change", function () {

        checkout.min = checkin.value;

        if (checkout.value && checkout.value <= checkin.value) {
            checkout.value = "";
        }

    });

    checkout.addEventListener("change", function () {

        if (checkin.value && checkout.value <= checkin.value) {

            alert("Check-out date must be after check-in date.");

            checkout.value = "";

        }

    });

    // ======================================
    // SUBMIT RESERVATION
    // ======================================

    bookingForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        // GET CUSTOMER INFORMATION

        const fullname = document.getElementById("fullname").value.trim();

        const phone = document.getElementById("phone").value.trim();

        const email = document.getElementById("email").value.trim();

        const checkinDate = checkin.value;

        const checkoutDate = checkout.value;

        const room = document.getElementById("room").value;

        const guests = Number(document.getElementById("guests").value);

        const message = document.getElementById("message").value.trim();

        // ==================================
        // VALIDATE FORM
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

        if (!["Executive", "VIP"].includes(room)) {

            alert("Please select a valid room category.");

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
        // CALCULATE NIGHTS
        // ==================================

        const firstDate = new Date(checkinDate + "T00:00:00");

        const lastDate = new Date(checkoutDate + "T00:00:00");

        const nights = Math.round(
            (lastDate - firstDate) / (1000 * 60 * 60 * 24)
        );

        // ==================================
        // PREPARE BOOKING DATA
        // ==================================

        const bookingData = {

            name: fullname,

            phone: phone,

            email: email,

            checkIn: checkinDate,

            checkOut: checkoutDate,

            roomType: room,

            guests: guests,

            message: message,

            status: "Pending",

            nights: nights,

            createdAt: serverTimestamp()

        };

        // ==================================
        // PREVENT DOUBLE SUBMISSION
        // ==================================

        const submitButton = bookingForm.querySelector(
            'button[type="submit"]'
        );

        const originalButtonText = submitButton
            ? submitButton.textContent
            : "";

        if (submitButton) {

            submitButton.disabled = true;

            submitButton.textContent = "Submitting...";

        }

        try {

            // ==================================
            // SAVE TO FIREBASE
            // ==================================

            const bookingRef = await addDoc(
                collection(db, "bookings"),
                bookingData
            );

            console.log("Reservation saved:", bookingRef.id);

            // ==================================
            // CREATE RESERVATION MESSAGE
            // ==================================

            const bookingMessage =

`JAYKUNS LOUNGE
NEW RESERVATION REQUEST

CUSTOMER DETAILS

Full Name: ${fullname}

Phone Number: ${phone}

Email: ${email || "Not provided"}

BOOKING DETAILS

Booking Reference: ${bookingRef.id}

Room Category: ${room}

Check-in Date: ${formattedCheckin}

Check-out Date: ${formattedCheckout}

Number of Nights: ${nights}

Number of Guests: ${guests}

Additional Information:
${message || "None"}

Please confirm room availability and applicable room price.

Thank you.
JAYKUNS LOUNGE WEBSITE`;

            // ==================================
            // ASK CUSTOMER HOW TO SEND
            // ==================================

            const sendByEmail = confirm(
                "Your reservation has been saved!\n\n" +
                "Press OK to send the reservation to Jaykuns Lounge by EMAIL.\n\n" +
                "Press CANCEL to send it through WHATSAPP."
            );

            // ==================================
            // EMAIL OPTION
            // ==================================

            if (sendByEmail) {

                const subject = encodeURIComponent(
                    "New Room Reservation - Jaykuns Lounge"
                );

                const body = encodeURIComponent(bookingMessage);

                const emailURL =
                    "mailto:" +
                    hotelEmail +
                    "?subject=" +
                    subject +
                    "&body=" +
                    body;

                window.location.href = emailURL;

            }

            // ==================================
            // WHATSAPP OPTION
            // ==================================

            else {

                const whatsappURL =
                    "https://wa.me/" +
                    hotelWhatsApp +
                    "?text=" +
                    encodeURIComponent(bookingMessage);

                window.location.href = whatsappURL;

            }

            // ==================================
            // RESET FORM
            // ==================================

            bookingForm.reset();

            checkout.min = todayString;

        }

        catch (error) {

            console.error("Reservation error:", error);

            alert(
                "Sorry, your reservation could not be saved. Please check your internet connection and try again."
            );

        }

        finally {

            if (submitButton) {

                submitButton.disabled = false;

                submitButton.textContent = originalButtonText;

            }

        }

    });

}

// ==========================================
// 4. FOOTER YEAR
// ==========================================

const footerYear = document.querySelector(".footer-bottom p");

if (footerYear) {

    footerYear.innerHTML =
        `&copy; ${new Date().getFullYear()} Jaykuns Lounge. All Rights Reserved.`;

}

// ==========================================
// 5. CONSOLE MESSAGE
// ==========================================

console.log("Jaykuns Lounge Website Connected Successfully.");