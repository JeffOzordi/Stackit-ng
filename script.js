window.addEventListener("load", () => {

    const loader = document.getElementById("loader");
    const content = document.getElementById("content");

    setTimeout(() => {

        loader.classList.add("hide");
        // content.classList.add("show");

        // remove after fade animation ends
        setTimeout(() => {
            loader.remove();
            console.log("Loader removed");
            console.log(document.getElementById("loader"));
        }, 600);

    }, 2600);

});

const cursor = document.querySelector(".glass-cursor");

let mouseX = 0;
let mouseY = 0;

let currentX = 0;
let currentY = 0;

document.addEventListener("mousemove", (e)=>{
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function animate(){
    currentX += (mouseX - currentX) * 0.25;
    currentY += (mouseY - currentY) * 0.25;

    cursor.style.transform =
        `translate(${currentX}px, ${currentY}px) translate(-50%, -50%)`;

    requestAnimationFrame(animate);
}

animate();

document.querySelectorAll("a, button, .icon").forEach((el)=>{
    el.addEventListener("mouseenter", ()=>{
        cursor.style.width = "40px";
        cursor.style.height = "40px";
    });

    el.addEventListener("mouseleave", ()=>{
        cursor.style.width = "20px";
        cursor.style.height = "20px";
    });
});

const collapsible = document.querySelectorAll(".collapsible");
const navToggler = document.querySelector(".nav__toggler");
collapsible.forEach((item) => 
    item.addEventListener("click", function(){
        this.classList.toggle("collapsible--expanded");
    })
); 

navToggler.addEventListener('click', () => {
  navToggler.classList.toggle('fa-bars')
  navToggler.classList.toggle('fa-times')
})

// whatsappp
const whatsappBtn = document.querySelector(".whatsappAPI");
const notification = document.querySelector(".notification");
const chatPopup = document.getElementById("whatsappChat");
const closeChat = document.getElementById("closeChat");
const sendBtn = document.getElementById("sendBtn");
const inputEL = document.getElementById("chatInput");

whatsappBtn.addEventListener("click", () => {
    chatPopup.classList.toggle("show");
    notification.classList.add("hide");
});

closeChat.addEventListener("click", () => {
    chatPopup.classList.remove("show");
});

sendBtn.addEventListener('click', sendMessage)
inputEL.addEventListener('keypress', (e) => {
    if(e.key === 'Enter') {
      sendMessage()
    }
});


function sendMessage() {
    const message = inputEL.value;

    const phone = "2349133644912";

    window.open(
        `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,
        "_blank"
    );
}

const chatTime = document.querySelector(".chat-time");

const now = new Date();

const time = now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit"
});

chatTime.textContent = time+ '✓✓';

const observer = new IntersectionObserver((entries)=>{

    entries.forEach((entry)=>{

        if(entry.isIntersecting){
            entry.target.classList.add("show");
        }

    });

},{
    threshold:0.35
});

const hiddenElements =
document.querySelectorAll(".hidden");

hiddenElements.forEach((el)=>{
    observer.observe(el);
});

const images = [
    "./resources/jeff.png",
    "./resources/jeff-2.png",
    "./resources/jeff-3.png",
    "./resources/jeff-4.png",
    "./resources/no_bg.png" 
];

const heroImage = document.getElementById("qwert");

let currentIndex = 0;

setInterval(() => {
    currentIndex++;

    // Loop back to first image if we reach the end
    if (currentIndex >= images.length) {
        currentIndex = 0;
    }

    heroImage.src = images[currentIndex];

}, 4000); 

const meal = document.querySelectorAll(".meal-info");

function getRandomImage(excludeIndex = -1) {
    let index;
    do {
        index = Math.floor(Math.random() * meal.length);
    } while (index === excludeIndex);
    return index;
}

let lastIndex = -1;

function runTeaseCycle() {
    const index = getRandomImage(lastIndex);

    const img = meal[index];
    img.classList.add("tease");

    setTimeout(() => {
        img.classList.remove("tease");
        lastIndex = index;
        runTeaseCycle(); // repeat cycle
    }, 2000);
}

runTeaseCycle();

const deliveriesBtn = document.getElementById("deliveries-icon")
const cateringBtn = document.getElementById("catering-icon")
const eventsBtn = document.getElementById("events-icon")

const deliveriesEl = document.getElementById("deliveries")
const cateringEl = document.getElementById("catering")
const eventsEl = document.getElementById("events")

deliveriesBtn.addEventListener('click', () => {
    deliveriesEl.classList.toggle('show');
    cateringEl.classList.remove('show');
    eventsEl.classList.remove('show');
});

cateringBtn.addEventListener('click', () => {
    cateringEl.classList.toggle('show');
    deliveriesEl.classList.remove('show');
    eventsEl.classList.remove('show');
});

eventsBtn.addEventListener('click', () => {
    console.log("events")
    eventsEl.classList.toggle('show')
    cateringEl.classList.remove('show')
    deliveriesEl.classList.remove('show')
});