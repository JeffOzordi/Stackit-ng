window.addEventListener("load", () => {

    const loader = document.getElementById("loader");
    const content = document.getElementById("content");

    setTimeout(() => {

        loader.classList.add("hide");
        content.classList.add("show");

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
        cursor.style.width = "50px";
        cursor.style.height = "50px";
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
const chatPopup = document.getElementById("whatsappChat");
const closeChat = document.getElementById("closeChat");
const sendBtn = document.getElementById("sendBtn");
const inputEL = document.getElementById("chatInput");

whatsappBtn.addEventListener("click", () => {
    chatPopup.classList.toggle("show");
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

    const phone = "+2348134595301";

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