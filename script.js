/* =========================================================
   TOMODACHI ORIENTAL FOOD
   CARROSSEL
========================================================= */

const track = document.querySelector(".carousel-track");

const dishes = document.querySelectorAll(".dish");

const dots = document.querySelectorAll(".dot");

const nextButton = document.querySelector(".next");

const prevButton = document.querySelector(".prev");


let currentSlide = 0;


/* =========================================================
   ATUALIZAR CARROSSEL
========================================================= */

function updateCarousel() {

    track.style.transform =
        `translateX(-${currentSlide * 100}%)`;


    dots.forEach((dot, index) => {

        dot.classList.toggle(
            "active",
            index === currentSlide
        );

    });

}


/* =========================================================
   PRÓXIMO
========================================================= */

function nextSlide() {

    currentSlide++;

    if (currentSlide >= dishes.length) {

        currentSlide = 0;

    }

    updateCarousel();

}


/* =========================================================
   ANTERIOR
========================================================= */

function previousSlide() {

    currentSlide--;

    if (currentSlide < 0) {

        currentSlide = dishes.length - 1;

    }

    updateCarousel();

}


/* =========================================================
   EVENTOS
========================================================= */

nextButton.addEventListener(
    "click",
    nextSlide
);


prevButton.addEventListener(
    "click",
    previousSlide
);


/* =========================================================
   DOTS
========================================================= */

dots.forEach((dot, index) => {

    dot.addEventListener(
        "click",
        () => {

            currentSlide = index;

            updateCarousel();

        }
    );

});


/* =========================================================
   AUTO PLAY
========================================================= */

let autoPlay =
    setInterval(nextSlide, 6000);


/* =========================================================
   PAUSAR AO PASSAR O MOUSE
========================================================= */

const carousel =
    document.querySelector(".carousel");


carousel.addEventListener(
    "mouseenter",
    () => {

        clearInterval(autoPlay);

    }
);


carousel.addEventListener(
    "mouseleave",
    () => {

        autoPlay =
            setInterval(nextSlide, 6000);

    }
);


/* =========================================================
   SWIPE NO CELULAR
========================================================= */

let touchStartX = 0;

let touchEndX = 0;


carousel.addEventListener(
    "touchstart",
    (event) => {

        touchStartX =
            event.changedTouches[0].screenX;

    },
    { passive: true }
);


carousel.addEventListener(
    "touchend",
    (event) => {

        touchEndX =
            event.changedTouches[0].screenX;

        handleSwipe();

    },
    { passive: true }
);


function handleSwipe() {

    const difference =
        touchStartX - touchEndX;


    if (Math.abs(difference) < 50) {

        return;

    }


    if (difference > 0) {

        nextSlide();

    } else {

        previousSlide();

    }

}


/* =========================================================
   SCROLL REVEAL
========================================================= */

const revealElements =
    document.querySelectorAll(
        ".section-title, .about-content, .dish"
    );


const observer =
    new IntersectionObserver(
        (entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "show"
                    );

                }

            });

        },
        {
            threshold: 0.15
        }
    );


revealElements.forEach(element => {

    observer.observe(element);

});










document.addEventListener("DOMContentLoaded", function () {

    const popup = document.getElementById("creationPopup");
    const close = document.getElementById("creationClose");
    const button = document.getElementById("creationButton");

    if (!popup || !close || !button) {
        console.error("Elementos do pop-up não encontrados.");
        return;
    }

    function abrirPopup() {
        popup.classList.add("active");
        document.body.style.overflow = "hidden";
    }

    function fecharPopup() {
        popup.classList.remove("active");
        document.body.style.overflow = "";
    }

    // Abre automaticamente
    setTimeout(function () {
        abrirPopup();
    }, 500);

    // Botão X
    close.addEventListener("click", function () {
        fecharPopup();
    });

    // Botão CONTINUAR
    button.addEventListener("click", function () {
        fecharPopup();
    });

    // Clique fora do modal
    popup.addEventListener("click", function (event) {
        if (event.target === popup) {
            fecharPopup();
        }
    });

    // Tecla ESC
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            fecharPopup();
        }
    });

});