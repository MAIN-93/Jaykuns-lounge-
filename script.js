/* =========================================
JAYKUNS LOUNGE
MODERN LUXURY WEBSITE STYLESHEET
========================================= */

/* GOOGLE FONTS */

@import url(‘https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@400;500;600;700&display=swap’);

/* =========================================
GLOBAL SETTINGS
========================================= */

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    }

:root {
–black: #111111;
–dark: #191714;
–brown: #593d2b;
–brown-light: #8b674b;
–champagne: #c7a77b;
–white: #ffffff;
–light: #f7f5f1;
–gray: #777777;
–border: #e8e3dc;
}

html {
scroll-behavior: smooth;
scroll-padding-top: 90px;
}

body {
font-family: ‘DM Sans’, sans-serif;
color: var(–black);
background: var(–white);
line-height: 1.7;
overflow-x: hidden;
}

img {
width: 100%;
display: block;
object-fit: cover;
}

a {
text-decoration: none;
color: inherit;
}

button,
input,
select,
textarea {
font: inherit;
}

button {
cursor: pointer;
}

.container {
width: 90%;
max-width: 1200px;
margin: auto;
}

.section-padding {
padding: 110px 0;
}

/* =========================================
HEADER
========================================= */

.header {
width: 100%;
height: 85px;
background: rgba(255, 255, 255, 0.97);
position: sticky;
top: 0;
z-index: 1000;
box-shadow: 0 3px 25px rgba(0, 0, 0, 0.05);
backdrop-filter: blur(15px);
}

.nav-container {
height: 100%;
display: flex;
align-items: center;
justify-content: space-between;
}

.logo {
font-family: ‘Playfair Display’, serif;
font-size: 27px;
font-weight: 700;
letter-spacing: 2px;
color: var(–black);
line-height: 1.1;
}

.logo span {
display: block;
font-family: ‘DM Sans’, sans-serif;
font-size: 10px;
letter-spacing: 6px;
color: var(–brown);
text-align: center;
}

.navbar {
display: flex;
align-items: center;
gap: 30px;
}

.navbar a {
font-size: 12px;
font-weight: 600;
color: #333;
transition: 0.3s;
}

.navbar a:hover {
color: var(–brown-light);
}

.nav-button {
background: var(–black);
color: var(–white);
padding: 14px 25px;
font-size: 12px;
font-weight: 600;
transition: 0.3s;
}

.nav-button:hover {
background: var(–brown);
}

.menu-toggle {
display: none;
background: none;
border: none;
font-size: 24px;
color: var(–black);
}

/* =========================================
HERO SECTION
========================================= */

.hero {
min-height: 680px;
height: 88vh;
max-height: 900px;

background:
    linear-gradient(
        90deg,
        rgba(12, 11, 10, 0.88) 0%,
        rgba(12, 11, 10, 0.62) 45%,
        rgba(12, 11, 10, 0.15) 100%
    ),
    url('images/lounge.jpg') center/cover no-repeat;
position: relative;
display: flex;
align-items: center;
overflow: hidden;

}

.hero::after {
content: “”;
position: absolute;
inset: 0;
background: linear-gradient(
0deg,
rgba(0, 0, 0, 0.4),
transparent 40%
);
pointer-events: none;
}

.hero-overlay {
position: absolute;
inset: 0;
background: transparent;
}

.hero-content {
position: relative;
z-index: 2;
color: var(–white);
max-width: 780px;
margin-left: 10%;
padding: 40px 20px;
animation: fadeUp 1s ease;
}

.hero-subtitle,
.section-subtitle {
color: var(–champagne);
font-size: 11px;
font-weight: 700;
letter-spacing: 5px;
margin-bottom: 22px;
text-transform: uppercase;
}

.hero h1 {
font-family: ‘Playfair Display’, serif;
font-size: clamp(50px, 7vw, 88px);
line-height: 1.08;
font-weight: 500;
margin-bottom: 28px;
max-width: 750px;
}

.hero h1 span {
color: var(–champagne);
}

.hero-description {
font-size: 15px;
max-width: 500px;
color: #e8e8e8;
margin-bottom: 38px;
line-height: 1.9;
}

.hero-buttons {
display: flex;
flex-wrap: wrap;
gap: 15px;
}

.primary-button,
.secondary-button {
display: inline-block;
padding: 16px 30px;
font-size: 11px;
font-weight: 700;
letter-spacing: 1px;
transition: 0.3s;
}

.primary-button {
background: var(–champagne);
color: var(–black);
}

.primary-button:hover {
background: var(–white);
transform: translateY(-3px);
}

.secondary-button {
border: 1px solid rgba(255, 255, 255, 0.8);
color: var(–white);
}

.secondary-button:hover {
background: var(–white);
color: var(–black);
transform: translateY(-3px);
}

.hero-bottom {
position: absolute;
bottom: 30px;
left: 10%;
right: 10%;
display: flex;
justify-content: space-between;
color: var(–white);
font-size: 12px;
z-index: 3;
}

.hero-bottom i {
color: var(–champagne);
margin-right: 8px;
}

/* =========================================
BOOKING INFORMATION STRIP
========================================= */

.booking-info {
background: var(–dark);
color: var(–white);
padding: 38px 0;
border-bottom: 1px solid rgba(255,255,255,0.08);
}

.booking-info-container {
display: grid;
grid-template-columns: repeat(4, 1fr);
gap: 25px;
}

.booking-info-item {
display: flex;
align-items: center;
gap: 16px;
}

.booking-info-item i {
color: var(–champagne);
font-size: 28px;
}

.booking-info-item h3 {
font-size: 13px;
font-weight: 600;
}

.booking-info-item p {
font-size: 11px;
color: #aaa;
}

/* =========================================
SECTION HEADINGS
========================================= */

.section-heading {
text-align: center;
max-width: 680px;
margin: 0 auto 60px;
}

.section-heading h2,
.about-content h2,
.booking-text h2 {
font-family: ‘Playfair Display’, serif;
font-size: clamp(32px, 4vw, 47px);
line-height: 1.2;
font-weight: 500;
margin-bottom: 20px;
}

.section-heading > p:last-child {
color: var(–gray);
font-size: 14px;
line-height: 1.9;
}

/* =========================================
ABOUT SECTION
========================================= */

.about-container {
display: grid;
grid-template-columns: 1fr 1fr;
gap: 85px;
align-items: center;
}

.about-image {
position: relative;
}

.about-image img {
height: 490px;
border-radius: 3px;
}

.experience-box {
position: absolute;
bottom: -25px;
right: -20px;
background: var(–brown);
color: var(–white);
padding: 27px 38px;
text-align: center;
box-shadow: 0 12px 35px rgba(0,0,0,0.15);
}

.experience-box h3 {
font-family: ‘Playfair Display’, serif;
font-size: 25px;
}

.experience-box p {
font-size: 11px;
letter-spacing: 1px;
}

.about-content > p:not(.section-subtitle) {
color: var(–gray);
font-size: 14px;
margin-bottom: 20px;
line-height: 1.9;
}

.text-button {
display: inline-block;
margin-top: 22px;
color: var(–brown);
font-size: 12px;
font-weight: 700;
letter-spacing: 1px;
}

.text-button i {
margin-left: 8px;
transition: 0.3s;
}

.text-button:hover i {
margin-left: 15px;
}

/* =========================================
ROOMS SECTION
========================================= */

.rooms {
background:
linear-gradient(
135deg,
#f8f6f2,
#eeeae2
);
}

.rooms-grid {
display: grid;
grid-template-columns: repeat(3, 1fr);
gap: 28px;
}

.room-card {
background: var(–white);
overflow: hidden;
transition: 0.4s;
border: 1px solid rgba(0,0,0,0.04);
box-shadow: 0 5px 20px rgba(0,0,0,0.035);
}

.room-card:hover {
transform: translateY(-10px);
box-shadow: 0 20px 45px rgba(0,0,0,0.11);
}

.room-image {
height: 270px;
position: relative;
overflow: hidden;
}

.room-image img {
height: 100%;
transition: transform 0.7s;
}

.room-card:hover .room-image img {
transform: scale(1.08);
}

.room-tag {
position: absolute;
top: 18px;
left: 18px;
background: var(–brown);
color: var(–white);
padding: 8px 15px;
font-size: 10px;
font-weight: 700;
letter-spacing: 1px;
}

.vip-tag {
background: var(–black);
}

.room-details {
padding: 28px;
}

.room-details h3 {
font-family: ‘Playfair Display’, serif;
font-size: 24px;
font-weight: 500;
margin-bottom: 12px;
}

.room-details > p {
color: var(–gray);
font-size: 13px;
min-height: 65px;
line-height: 1.8;
}

.room-price {
margin: 23px 0;
color: var(–brown);
}

.room-price h4 {
font-size: 22px;
}

.room-price span {
font-size: 12px;
color: var(–gray);
}

.room-button {
display: block;
text-align: center;
background: var(–black);
color: var(–white);
padding: 15px;
font-size: 11px;
font-weight: 700;
letter-spacing: 1px;
transition: 0.3s;
}

.room-button:hover {
background: var(–brown);
}

.room-note {
text-align: center;
margin-top: 38px;
color: var(–gray);
font-size: 13px;
}

/* =========================================
FACILITIES SECTION
========================================= */

.facilities-grid {
display: grid;
grid-template-columns: repeat(3, 1fr);
gap: 20px;
}

.facility-card {
border: 1px solid var(–border);
padding: 38px 30px;
transition: 0.4s;
background: var(–white);
}

.facility-card:hover {
background: var(–dark);
color: var(–white);
transform: translateY(-7px);
border-color: var(–dark);
}

.facility-card i {
font-size: 31px;
color: var(–brown-light);
margin-bottom: 22px;
transition: 0.3s;
}

.facility-card:hover i {
color: var(–champagne);
}

.facility-card h3 {
font-family: ‘Playfair Display’, serif;
font-size: 21px;
margin-bottom: 12px;
}

.facility-card p {
color: var(–gray);
font-size: 13px;
line-height: 1.8;
}

.facility-card:hover p {
color: #ccc;
}

/* =========================================
GALLERY
========================================= */

.gallery {
background: var(–light);
}

.gallery-grid {
display: grid;
grid-template-columns: repeat(3, 1fr);
grid-auto-rows: 260px;
gap: 17px;
}

.gallery-grid img {
height: 100%;
border-radius: 3px;
transition: 0.5s;
cursor: pointer;
}

.gallery-grid img:hover {
transform: scale(1.025);
box-shadow: 0 12px 30px rgba(0,0,0,0.12);
}

/* =========================================
BOOKING SECTION
========================================= */

.booking {
background:
linear-gradient(
120deg,
rgba(15, 14, 12, 0.97),
rgba(48, 35, 25, 0.96)
);
color: var(–white);
position: relative;
}

.booking-container {
display: grid;
grid-template-columns: 1fr 1fr;
gap: 75px;
align-items: center;
}

.booking-text > p:not(.section-subtitle) {
color: #ccc;
font-size: 14px;
margin-bottom: 25px;
line-height: 1.9;
}

.booking-contact p {
margin: 17px 0;
font-size: 14px;
}

.booking-contact i {
color: var(–champagne);
margin-right: 12px;
}

.booking-form {
background: var(–white);
color: var(–black);
padding: 40px;
box-shadow: 0 20px 60px rgba(0,0,0,0.2);
}

.booking-form h3 {
font-family: ‘Playfair Display’, serif;
font-size: 27px;
font-weight: 500;
margin-bottom: 28px;
}

.form-group {
margin-bottom: 19px;
}

.form-group label {
display: block;
font-size: 11px;
font-weight: 700;
margin-bottom: 8px;
}

.form-group input,
.form-group select,
.form-group textarea {
width: 100%;
padding: 14px;
border: 1px solid var(–border);
outline: none;
background: #faf9f7;
font-size: 13px;
border-radius: 2px;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
border-color: var(–brown);
background: var(–white);
}

.form-row {
display: grid;
grid-template-columns: 1fr 1fr;
gap: 15px;
}

.booking-submit {
width: 100%;
padding: 16px;
background: var(–brown);
color: var(–white);
border: none;
font-weight: 700;
font-size: 12px;
letter-spacing: 1px;
transition: 0.3s;
}

.booking-submit:hover {
background: var(–black);
}

.booking-submit:disabled {
opacity: 0.65;
cursor: not-allowed;
}

.form-note {
color: var(–gray);
font-size: 11px;
margin-top: 15px;
}

/* =========================================
CONTACT SECTION
========================================= */

.contact-grid {
display: grid;
grid-template-columns: repeat(3, 1fr);
gap: 25px;
}

.contact-card {
text-align: center;
padding: 35px 25px;
border: 1px solid var(–border);
transition: 0.3s;
background: var(–white);
}

.contact-card:hover {
transform: translateY(-5px);
box-shadow: 0 12px 30px rgba(0,0,0,0.06);
}

.contact-card i {
font-size: 29px;
color: var(–brown-light);
margin-bottom: 18px;
}

.contact-card h3 {
font-family: ‘Playfair Display’, serif;
margin-bottom: 10px;
}

.contact-card p {
color: var(–gray);
font-size: 13px;
overflow-wrap: anywhere;
}

.contact-buttons {
display: flex;
justify-content: center;
gap: 15px;
margin-top: 38px;
flex-wrap: wrap;
}

.contact-button,
.whatsapp-button {
padding: 15px 28px;
color: var(–white);
font-size: 12px;
font-weight: 600;
transition: 0.3s;
}

.contact-button {
background: var(–black);
}

.whatsapp-button {
background: #168b55;
}

.contact-button:hover,
.whatsapp-button:hover {
transform: translateY(-3px);
opacity: 0.9;
}

.contact-button i,
.whatsapp-button i {
margin-right: 8px;
}

/* =========================================
FOOTER
========================================= */

.footer {
background: #0d0d0d;
color: var(–white);
padding-top: 75px;
}

.footer-container {
display: grid;
grid-template-columns: 2fr 1fr 1fr;
gap: 60px;
padding-bottom: 55px;
}

.footer .logo {
color: var(–white);
display: inline-block;
margin-bottom: 22px;
}

.footer-brand p {
color: #aaa;
font-size: 13px;
max-width: 310px;
line-height: 1.9;
}

.footer-links {
display: flex;
flex-direction: column;
gap: 13px;
}

.footer-links h3 {
font-family: ‘Playfair Display’, serif;
margin-bottom: 12px;
font-size: 19px;
}

.footer-links a,
.footer-links p {
color: #aaa;
font-size: 12px;
transition: 0.3s;
}

.footer-links a:hover {
color: var(–champagne);
}

.footer-bottom {
text-align: center;
border-top: 1px solid #292929;
padding: 22px;
color: #999;
font-size: 11px;
}

/* =========================================
FLOATING WHATSAPP
========================================= */

.whatsapp-float {
position: fixed;
bottom: 25px;
right: 25px;
width: 58px;
height: 58px;
background: #168b55;
color: var(–white);
border-radius: 50%;
display: flex;
align-items: center;
justify-content: center;
font-size: 28px;
z-index: 999;
box-shadow: 0 6px 20px rgba(0,0,0,0.2);
transition: 0.3s;
}

.whatsapp-float:hover {
transform: scale(1.1);
}

/* =========================================
ANIMATIONS
========================================= */

@keyframes fadeUp {
from {
opacity: 0;
transform: translateY(30px);
}

to {
    opacity: 1;
    transform: translateY(0);
}

}

/* =========================================
TABLET RESPONSIVENESS
========================================= */

@media (max-width: 992px) {

.navbar {
    gap: 15px;
}
.navbar a {
    font-size: 11px;
}
.nav-button {
    padding: 11px 15px;
}
.booking-info-container {
    grid-template-columns: repeat(2, 1fr);
}
.about-container {
    gap: 40px;
}
.rooms-grid {
    grid-template-columns: repeat(2, 1fr);
}
.facilities-grid {
    grid-template-columns: repeat(2, 1fr);
}
.booking-container {
    gap: 35px;
}

}

/* =========================================
MOBILE RESPONSIVENESS
========================================= */

@media (max-width: 768px) {

.section-padding {
    padding: 75px 0;
}
.header {
    height: 75px;
}
.navbar {
    display: none;
    position: absolute;
    top: 75px;
    left: 0;
    width: 100%;
    background: var(--white);
    flex-direction: column;
    align-items: flex-start;
    padding: 28px 5%;
    gap: 22px;
    box-shadow: 0 10px 20px rgba(0,0,0,0.08);
}
.navbar.active {
    display: flex;
}
.navbar a {
    font-size: 14px;
}
.nav-button {
    display: none;
}
.menu-toggle {
    display: block;
}
.hero {
    height: 78vh;
    min-height: 560px;
    background-position: 60% center;
}
.hero-content {
    margin-left: 0;
    padding: 25px;
}
.hero h1 {
    font-size: clamp(42px, 9vw, 58px);
}
.hero-description {
    font-size: 13px;
}
.hero-bottom {
    left: 5%;
    right: 5%;
    font-size: 10px;
}
.booking-info-container {
    gap: 25px 15px;
}
.booking-info-item i {
    font-size: 22px;
}
.booking-info-item h3 {
    font-size: 12px;
}
.booking-info-item p {
    font-size: 10px;
}
.about-container {
    grid-template-columns: 1fr;
    gap: 50px;
}
.about-image img {
    height: 370px;
}
.experience-box {
    right: 0;
}
.rooms-grid {
    grid-template-columns: 1fr;
}
.room-image {
    height: 300px;
}
.facilities-grid {
    grid-template-columns: 1fr 1fr;
}
.gallery-grid {
    grid-template-columns: 1fr 1fr;
    grid-auto-rows: 190px;
}
.booking-container {
    grid-template-columns: 1fr;
}
.booking-form {
    padding: 30px 23px;
}
.contact-grid {
    grid-template-columns: 1fr;
}
.footer-container {
    grid-template-columns: 1fr 1fr;
    gap: 35px;
}
.footer-brand {
    grid-column: 1 / -1;
}

}

/* =========================================
SMALL MOBILE DEVICES
========================================= */

@media (max-width: 480px) {

.container {
    width: 92%;
}
.logo {
    font-size: 23px;
}
.hero {
    min-height: 540px;
    height: 78vh;
}
.hero h1 {
    font-size: 43px;
}
.hero-subtitle {
    font-size: 10px;
    letter-spacing: 3px;
}
.hero-buttons {
    flex-direction: column;
    align-items: stretch;
}
.primary-button,
.secondary-button {
    text-align: center;
    width: 100%;
}
.hero-bottom {
    font-size: 9px;
    gap: 12px;
}
.booking-info-container {
    grid-template-columns: 1fr 1fr;
}
.facilities-grid {
    grid-template-columns: 1fr;
}
.gallery-grid {
    grid-auto-rows: 155px;
    gap: 10px;
}
.form-row {
    grid-template-columns: 1fr;
    gap: 0;
}
.footer-container {
    grid-template-columns: 1fr;
}
.footer-brand {
    grid-column: auto;
}
.contact-buttons {
    flex-direction: column;
}
.contact-button,
.whatsapp-button {
    text-align: center;
}
.whatsapp-float {
    width: 52px;
    height: 52px;
    font-size: 24px;
    right: 17px;
    bottom: 17px;
}

}

/* =========================================
REDUCED MOTION ACCESSIBILITY
========================================= */

@media (prefers-reduced-motion: reduce) {

*,
*::before,
*::after {
    scroll-behavior: auto !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
}

}