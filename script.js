/* ==========================================
   POSON DANSALA WEBSITE
   script.js
========================================== */

// ==========================================
// CHANGE THIS TO YOUR EVENT DATE & TIME
// ==========================================

const eventDate = new Date("June 29, 2026 11:30:00").getTime();

// ==========================================
// COUNTDOWN TIMER
// ==========================================

const countdown = setInterval(function(){

    const now = new Date().getTime();

    const distance = eventDate - now;

    const days =
    Math.floor(distance / (1000 * 60 * 60 * 24));

    const hours =
    Math.floor(
    (distance % (1000 * 60 * 60 * 24))
    /
    (1000 * 60 * 60)
    );

    const minutes =
    Math.floor(
    (distance % (1000 * 60 * 60))
    /
    (1000 * 60)
    );

    const seconds =
    Math.floor(
    (distance % (1000 * 60))
    /
    1000
    );

    document.getElementById("days").innerHTML =
    days.toString().padStart(2,"0");

    document.getElementById("hours").innerHTML =
    hours.toString().padStart(2,"0");

    document.getElementById("minutes").innerHTML =
    minutes.toString().padStart(2,"0");

    document.getElementById("seconds").innerHTML =
    seconds.toString().padStart(2,"0");

    if(distance < 0){

        clearInterval(countdown);

        document.getElementById("countdown").innerHTML =

        `
        <h2 style="
        color:#FFD54F;
        font-size:2rem;
        ">
        🍦 WE ARE NOW OPEN! 🍦
        </h2>
        `;

    }

},1000);


// ==========================================
// BUTTON RIPPLE EFFECT
// ==========================================

const buttons = document.querySelectorAll(".btn,.btn2,.map-btn");

buttons.forEach(button=>{

button.addEventListener("click",function(e){

const circle=document.createElement("span");

const diameter=Math.max(
button.clientWidth,
button.clientHeight
);

const radius=diameter/2;

circle.style.width=
circle.style.height=
`${diameter}px`;

circle.style.left=
`${e.clientX-button.offsetLeft-radius}px`;

circle.style.top=
`${e.clientY-button.offsetTop-radius}px`;

circle.classList.add("ripple");

const ripple=
button.getElementsByClassName("ripple")[0];

if(ripple){

ripple.remove();

}

button.appendChild(circle);

});

});


// ==========================================
// RANDOM GLOW FOR ICE CREAMS
// ==========================================

const iceCreams=document.querySelectorAll(".item");

iceCreams.forEach(item=>{

item.addEventListener("mouseenter",()=>{

item.style.boxShadow=
"0 0 40px rgba(255,255,255,.45)";

});

item.addEventListener("mouseleave",()=>{

item.style.boxShadow="none";

});

});


// ==========================================
// FADE IN SECTIONS ON SCROLL
// ==========================================

const sections=document.querySelectorAll("section");

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform="translateY(0)";

}

});

},
{
threshold:0.15
});

sections.forEach(section=>{

section.style.opacity="0";

section.style.transform="translateY(60px)";

section.style.transition="1s";

observer.observe(section);

});


// ==========================================
// TITLE ANIMATION
// ==========================================

const title=document.querySelector("h1");

let grow=true;

setInterval(()=>{

if(grow){

title.style.transform="scale(1.03)";

}else{

title.style.transform="scale(1)";

}

grow=!grow;

},1500);


// ==========================================
// RANDOM BACKGROUND COLOR SHIFT
// ==========================================

let hue=220;

setInterval(()=>{

hue+=0.15;

document.body.style.background=

`linear-gradient(
180deg,
hsl(${hue},65%,12%),
hsl(${hue+10},60%,22%),
hsl(${hue+20},55%,35%)
)`;

},100);


// ==========================================
// CONSOLE MESSAGE 😄
// ==========================================

console.log("Happy Poson Poya!");
console.log("Developed with ❤️");