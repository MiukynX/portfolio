// FAQ

const accordion = document.querySelectorAll(".accordion");

accordion.forEach(button => {

    button.addEventListener("click", () => {

        const panel = button.nextElementSibling;

        if(panel.style.display === "block"){
            panel.style.display = "none";
        }else{
            panel.style.display = "block";
        }

    });

});

// MODAL

const modal = document.getElementById("modal");
const openModal = document.getElementById("openModal");
const closeModal = document.querySelector(".close");

openModal.onclick = () => {
    modal.style.display = "flex";
}

closeModal.onclick = () => {
    modal.style.display = "none";
}

window.onclick = (e) => {
    if(e.target === modal){
        modal.style.display = "none";
    }
}
// PROJECT CAROUSEL

const images = [

    "images/project1.png",
    "images/project2.png",
    "images/project3.png",
    "images/project4.png"

];

let currentImage = 0;

const carouselImage =
document.getElementById("carousel-image");

const dots =
document.querySelectorAll(".dot");

// NEXT

document.getElementById("next").onclick = () => {

    currentImage++;

    if(currentImage >= images.length){
        currentImage = 0;
    }

    updateCarousel();

};

// PREV

document.getElementById("prev").onclick = () => {

    currentImage--;

    if(currentImage < 0){
        currentImage = images.length - 1;
    }

    updateCarousel();

};

// UPDATE

function updateCarousel(){

    carouselImage.src = images[currentImage];

    dots.forEach(dot => {
        dot.classList.remove("active");
    });

    dots[currentImage]
    .classList.add("active");

}

// DOT CLICK

function setImage(index){

    currentImage = index;

    updateCarousel();

}

// SECOND PROJECT CAROUSEL

const images2 = [

    "images/monitor1.png",
    "images/monitor2.png",
    "images/monitor3.png"

];

let currentImage2 = 0;

const carouselImage2 =
document.getElementById("carousel-image2");

const dots2 =
document.querySelectorAll(".dot2");

// NEXT

document.getElementById("next2").onclick = () => {

    currentImage2++;

    if(currentImage2 >= images2.length){
        currentImage2 = 0;
    }

    updateCarousel2();

};

// PREV

document.getElementById("prev2").onclick = () => {

    currentImage2--;

    if(currentImage2 < 0){
        currentImage2 = images2.length - 1;
    }

    updateCarousel2();

};

// UPDATE

function updateCarousel2(){

    carouselImage2.src =
    images2[currentImage2];

    dots2.forEach(dot => {
        dot.classList.remove("active2");
    });

    dots2[currentImage2]
    .classList.add("active2");

}

// DOT CLICK

function setImage2(index){

    currentImage2 = index;

    updateCarousel2();

}