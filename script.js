import { db } from "./firebase.js";

import {
  collection,
  addDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

// =====================================
// EMAILJS CONFIGURATION
// =====================================

const EMAILJS_SERVICE_ID = "service_8g11w1z";
const EMAILJS_TEMPLATE_ID = "template_6ubq9si";
const EMAILJS_PUBLIC_KEY = "oKuNGi_wbmN8lhjTH";

// HOTEL DETAILS
const HOTEL_EMAIL = "jakuns704@gmail.com";
const WHATSAPP_NUMBER = "2349136609908";

// =====================================
// LOAD EMAILJS
// =====================================

let emailjsReady = false;

async function loadEmailJS() {
  if (emailjsReady) return;

  if (!window.emailjs) {
    await new Promise((resolve, reject) => {
      const script = document.createElement("script");

      script.src =
        "https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js";

      script.onload = resolve;
      script.onerror = reject;

      document.head.appendChild(script);
    });
  }

  window.emailjs.init({
    publicKey: EMAILJS_PUBLIC_KEY
  });

  emailjsReady = true;
}

// =====================================
// MOBILE NAVIGATION
// =====================================

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
    });
  });
}

// =====================================
// RESERVATION FORM
// =====================================

const bookingForm = document.getElementById("booking-form");

if (bookingForm) {
  bookingForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const submitButton = bookingForm.querySelector(
      'button[type="submit"]'
    );

    const name = document.getElementById("fullname").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const email = document.getElementById("email").value.trim();
    const checkIn = document.getElementById("checkin").value;
    const checkOut = document.getElementById("checkout").value;
    const roomType = document.getElementById("room").value;
    const guests = document.getElementById("guests").value;
    const message = document.getElementById("message").value.trim();

    // VALIDATION

    if (
      !name ||
      !phone ||
      !email ||
      !checkIn ||
      !checkOut ||
      !roomType ||
      !guests
    ) {
      alert("Please complete all required fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    const arrival = new Date(checkIn);
    const departure = new Date(checkOut);

    if (departure <= arrival) {
      alert("Check-out must be after check-in.");
      return;
    }

    const nights = Math.ceil(
      (departure - arrival) / (1000 * 60 * 60 * 24)
    );

    const bookingData = {
      name,
      phone,
      email,
      checkIn,
      checkOut,
      roomType,
      guests,
      message,
      nights,
      status: "Pending",
      createdAt: serverTimestamp()
    };

    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = "Submitting...";
    }

    let bookingReference;

    // =====================================
    // STEP 1: SAVE TO FIREBASE
    // =====================================

    try {
      const bookingRef = await addDoc(
        collection(db, "bookings"),
        bookingData
      );

      bookingReference = bookingRef.id;

    } catch (error) {
      console.error("Firebase Error:", error);

      alert(
        "Your reservation could not be submitted. Please try again."
      );

      if (submitButton) {
        submitButton.disabled = false;
        submitButton.textContent = "Submit Reservation";
      }

      return;
    }

    // =====================================
    // STEP 2: SEND EMAIL AUTOMATICALLY
    // =====================================

    try {
      await loadEmailJS();

      const templateParams = {
        booking_reference: bookingReference,
        name: name,
        phone: phone,
        customer_email: email,
        room_type: roomType,
        check_in: checkIn,
        check_out: checkOut,
        nights: nights,
        guests: guests,
        message: message,
        to_email: HOTEL_EMAIL
      };

      await window.emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams
      );

      alert(
        "Your reservation request has been submitted successfully! Jaykuns Lounge will contact you shortly."
      );

      bookingForm.reset();

    } catch (error) {
      console.error("EmailJS Error:", error);

      const whatsappMessage =
        `Hello Jaykuns Lounge, I submitted a reservation request.\n\n` +
        `Booking Reference: ${bookingReference}\n` +
        `Name: ${name}\n` +
        `Phone: ${phone}\n` +
        `Email: ${email}\n` +
        `Room: ${roomType}\n` +
        `Check-in: ${checkIn}\n` +
        `Check-out: ${checkOut}\n` +
        `Guests: ${guests}\n\n` +
        `Please confirm receipt of my request.`;

      const whatsappLink =
        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
          whatsappMessage
        )}`;

      alert(
        "Your reservation was saved, but the email notification failed. You can contact Jaykuns Lounge through WhatsApp."
      );

      window.open(whatsappLink, "_blank");

      bookingForm.reset();

    } finally {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.textContent = "Submit Reservation";
      }
    }
  });
}

// =====================================
// FOOTER YEAR
// =====================================

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}