window.addEventListener("scroll", function() {
    var nav = document.querySelector("nav");
    nav.classList.toggle("sticky", window.scrollY > 0);
});



gsap.registerPlugin(ScrollTrigger);


/* button hover animation */
gsap.to(".cta-button", {
    scrollTrigger: {
        trigger: ".cta-button",
        start: "top 90%",
    },
    scale: 1,
    opacity: 1,
    duration: 1
});

/* HERO */

gsap.from(".hero-text", {
    y: 100,
    opacity: 0,
    duration: 1.2,
    ease: "power4.out"
});

gsap.from(".smallbox", {
    scale: 0.8,
    opacity: 0,
    duration: 1,
    delay: 0.5,
    ease: "back.out(1.7)"
});

/* LIFESTYLE */

gsap.from(".lifestyle-title h1", {
    scrollTrigger: {
        trigger: ".second-section",
        start: "top 80%",
    },
    y: 50,
    opacity: 0,
    duration: 1
});

gsap.from(".int-img", {
    scrollTrigger: {
        trigger: ".amenities-container",
        start: "top 70%",
    },
    x: -80,
    opacity: 0,
    duration: 1
});

gsap.from(".small-img-box", {
    scrollTrigger: {
        trigger: ".inside-img-group",
        start: "top 70%",
    },
    x: 80,
    opacity: 0,
    duration: 1,
    stagger: 0.3
});

/* LEADER */

gsap.from(".leader-card", {
    scrollTrigger: {
        trigger: ".leadership-section",
        start: "top 80%",
    },
    scale: 0.5,
    opacity: 0,
    duration: 1,
    ease: "elastic.out(1,0.5)"
});

/* LOCATION */

gsap.from(".location-text", {
    scrollTrigger: {
        trigger: ".location-section",
        start: "top 70%",
    },
    x: -50,
    opacity: 0,
    duration: 1
});

gsap.from(".map-box", {
    scrollTrigger: {
        trigger: ".location-section",
        start: "top 70%",
    },
    scale: 0.9,
    opacity: 0,
    duration: 1
});

gsap.from(".contact-card", {
    scrollTrigger: {
        trigger: ".location-section",
        start: "top 70%",
    },
    x: 50,
    opacity: 0,
    duration: 1
});

/* MOBILE MENU */

const hamburger = document.querySelector(".hamburger");
const mobileMenu = document.querySelector(".mobile-menu");
const closeMenu = document.querySelector(".close-menu");

hamburger.addEventListener("click", () => {
    mobileMenu.classList.add("active");
});

closeMenu.addEventListener("click", () => {
    mobileMenu.classList.remove("active");
});

document.querySelectorAll(".mobile-menu a").forEach(link => {
    link.addEventListener("click", () => {
        mobileMenu.classList.remove("active");
    });
});



// About Section Animation
gsap.from(".about-image", {
    scrollTrigger: {
        trigger: ".about-section",
        start: "top 70%", // Jab section 70% screen par aaye
    },
    x: -100,
    opacity: 0,
    duration: 1.2,
    ease: "power2.out"
});

gsap.from(".about-content h1, .about-content .sub-heading, .about-content p", {
    scrollTrigger: {
        trigger: ".about-section",
        start: "top 70%",
    },
    y: 50,
    opacity: 0,
    duration: 1,
    stagger: 0.2, // Ek ke baad ek aayenge text elements
    ease: "power3.out"
});

gsap.from(".feature-item", {
    scrollTrigger: {
        trigger: ".features-grid",
        start: "top 85%",
    },
    scale: 0.8,
    opacity: 0,
    duration: 0.8,
    stagger: 0.2, // Buttons ek-ek karke "pop" honge
    ease: "back.out(1.7)",
    clearProps: "opacity"
});