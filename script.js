// ==============================
// Typing Effect
// ==============================

const text = "Hi, I'm Arnav";
let index = 0;

function typeWriter() {
    if (index < text.length) {
        document.getElementById("typing").innerHTML += text.charAt(index);
        index++;
        setTimeout(typeWriter, 100);
    }
}

window.onload = function () {
    typeWriter();
    updateClock();
};

// ==============================
// Welcome Button
// ==============================

function showMessage() {
    document.getElementById("message").innerHTML =
        "🎉 Thanks for visiting my website!";
}

// ==============================
// Dark Mode
// ==============================

function toggleTheme() {
    document.body.classList.toggle("dark-mode");
}

// ==============================
// Live Date & Time
// ==============================

function updateClock() {

    const now = new Date();

    document.getElementById("clock").innerHTML =
        now.toLocaleString();

}

setInterval(updateClock, 1000);

// ==============================
// Contact Form Validation
// ==============================

function submitForm(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    if(name==="" || email===""){

        alert("Please fill all fields.");

        return;
    }

    alert("Thank you " + name + "! Your message has been received.");

    document.getElementById("contactForm").reset();

}

// ==============================
// Scroll to Top
// ==============================

window.onscroll = function () {

    let btn = document.getElementById("topBtn");

    if(document.documentElement.scrollTop > 300){
        btn.style.display="block";
    }
    else{
        btn.style.display="none";
    }

}

function topFunction(){

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });

}