const filterBtns = document.querySelectorAll(".filters button");
const images = document.querySelectorAll(".image");

filterBtns.forEach(btn => {

    btn.onclick = () => {

        document.querySelector(".active").classList.remove("active");

        btn.classList.add("active");

        let filter = btn.dataset.filter;

        images.forEach(image => {

            if (filter === "all" || image.classList.contains(filter)) {
                image.classList.remove("hide");
            } else {
                image.classList.add("hide");
            }

        });

    };

});

const galleryImages = document.querySelectorAll(".gallery img");

const lightbox = document.querySelector(".lightbox");

const lightboxImg = document.getElementById("lightbox-img");

const close = document.querySelector(".close");

const next = document.querySelector(".next");

const prev = document.querySelector(".prev");

let current = 0;

function showImage(index) {

    lightbox.style.display = "flex";

    lightboxImg.src = galleryImages[index].src;

    current = index;

}

galleryImages.forEach((img, index) => {

    img.onclick = () => showImage(index);

});

next.onclick = () => {

    current++;

    if (current >= galleryImages.length) {

        current = 0;

    }

    showImage(current);

};

prev.onclick = () => {

    current--;

    if (current < 0) {

        current = galleryImages.length - 1;

    }

    showImage(current);

};

close.onclick = () => {

    lightbox.style.display = "none";

};

lightbox.onclick = (e) => {

    if (e.target === lightbox) {

        lightbox.style.display = "none";

    }

};

document.addEventListener("keydown", (e) => {

    if (lightbox.style.display === "flex") {

        if (e.key === "ArrowRight") next.click();

        if (e.key === "ArrowLeft") prev.click();

        if (e.key === "Escape") close.click();

    }

});