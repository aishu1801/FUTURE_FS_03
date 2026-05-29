window.addEventListener("load",function(){

    document.querySelector(".loader").style.display="none";

});

/* ================= SCROLL REVEAL ================= */

window.addEventListener("scroll",reveal);

function reveal(){

    let reveals=document.querySelectorAll(".reveal");

    for(let i=0;i<reveals.length;i++){

        let windowHeight=window.innerHeight;

        let revealTop=reveals[i].getBoundingClientRect().top;

        let revealPoint=100;

        if(revealTop < windowHeight - revealPoint){

            reveals[i].classList.add("active");
        }
    }
}

reveal();

/* ================= MOBILE MENU ================= */

const menuBtn=document.querySelector(".menu-btn");

const navLinks=document.querySelector(".nav-links");

menuBtn.addEventListener("click",function(){

    navLinks.classList.toggle("active");

});

/* ================= CLOSE MENU ON CLICK ================= */

const navItems=document.querySelectorAll(".nav-links a");

navItems.forEach(item => {

    item.addEventListener("click",function(){

        navLinks.classList.remove("active");

    });

});

/* ================= BUTTON ALERT ================= */

const buttons=document.querySelectorAll("button");

buttons.forEach(button => {

    button.addEventListener("click",function(){

        if(button.innerText==="Book Now"){

            alert("Tour Package Booked Successfully!");

        }

    });

});

/* ================= NEWSLETTER ALERT ================= */

const newsletterForm=document.querySelector(".newsletter-form");

newsletterForm.addEventListener("submit",function(e){

    e.preventDefault();

    alert("Thank You For Subscribing!");

});

/* ================= CONTACT FORM ALERT ================= */

const contactForm=document.querySelector(".contact-form");

contactForm.addEventListener("submit",function(e){

    e.preventDefault();

    alert("Message Sent Successfully!");

});