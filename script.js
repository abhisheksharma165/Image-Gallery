const filterBtns = document.querySelectorAll(".filters button");
const images = document.querySelectorAll(".gallery .image");

filterBtns.forEach(btn => {

    btn.addEventListener("click", () => {

        document.querySelector(".filters .active").classList.remove("active");
        btn.classList.add("active");

        const filter = btn.dataset.filter;

        images.forEach((image, index) => {

            image.style.opacity = "0";
            image.style.transform = "scale(.8)";

            setTimeout(() => {

                if (filter === "all" || image.classList.contains(filter)) {

                    image.style.display = "block";

                    setTimeout(() => {

                        image.style.opacity = "1";
                        image.style.transform = "scale(1)";

                    }, 50);

                } else {

                    image.style.display = "none";

                }

            }, 250);

        });

    });

});

// =========================
// LIGHTBOX
// =========================

const galleryImages = document.querySelectorAll(".gallery img");

const lightbox = document.querySelector(".lightbox");
const lightboxImg = document.getElementById("lightbox-img");

const closeBtn = document.querySelector(".close");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

let current = 0;

// Show Image

function showImage(index) {

    current = index;

    lightbox.style.display = "flex";

    lightboxImg.style.opacity = "0";

    setTimeout(() => {

        lightboxImg.src = galleryImages[current].src;

        lightboxImg.style.opacity = "1";

    },150);

}

// Open

const imageCards = document.querySelectorAll(".image");

imageCards.forEach((card, index) => {
    card.addEventListener("click", () => {
        showImage(index);
    });
});

// Next

nextBtn.addEventListener("click",()=>{

    current++;

    if(current>=galleryImages.length){

        current=0;

    }

    showImage(current);

});

// Previous

prevBtn.addEventListener("click",()=>{

    current--;

    if(current<0){

        current=galleryImages.length-1;

    }

    showImage(current);

});

// Close

closeBtn.addEventListener("click",()=>{

    lightbox.style.display="none";

});

// Outside Click

lightbox.addEventListener("click",(e)=>{

    if(e.target===lightbox){

        lightbox.style.display="none";

    }

});

// Keyboard

document.addEventListener("keydown",(e)=>{

    if(lightbox.style.display==="flex"){

        if(e.key==="ArrowRight"){

            nextBtn.click();

        }

        if(e.key==="ArrowLeft"){

            prevBtn.click();

        }

        if(e.key==="Escape"){

            closeBtn.click();

        }

    }

});

// =========================
// IMAGE STAGGER ANIMATION
// =========================

window.addEventListener("load",()=>{

    images.forEach((image,index)=>{

        image.style.animationDelay=`${index*0.08}s`;

    });

});

// =========================
// TOUCH SWIPE
// =========================

let startX=0;

lightbox.addEventListener("touchstart",(e)=>{

    startX=e.touches[0].clientX;

});

lightbox.addEventListener("touchend",(e)=>{

    let endX=e.changedTouches[0].clientX;

    if(startX-endX>50){

        nextBtn.click();

    }

    if(endX-startX>50){

        prevBtn.click();

    }

});
