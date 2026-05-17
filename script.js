window.addEventListener("load", () => {

    const loader = document.getElementById("loader");
    const content = document.getElementById("content");
    // const heroImage = document.getElementById("hero__image");

    setTimeout(() => {

        loader.classList.add("hide");
        content.classList.add("show");

    }, 2600);

    // setTimeout(() => {

    //     // loader.classList.add("hide");
    //     heroImage.classList.add("show");

    // }, 3600);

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
    currentX += (mouseX - currentX) * 0.1;
    currentY += (mouseY - currentY) * 0.1;

    cursor.style.left = `${currentX}px`;
    cursor.style.top = `${currentY}px`;

    requestAnimationFrame(animate);
}

animate();

document.querySelectorAll("a, button").forEach((el)=>{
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