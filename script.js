document.addEventListener("DOMContentLoaded", () => {


/* =====================
BURGER MENU
===================== */


const burger = document.querySelector(".burger");
const nav = document.querySelector(".nav");


if(burger && nav){


    burger.addEventListener("click",()=>{


        burger.classList.toggle("open");

        nav.classList.toggle("active");


    });



    // Fermer le menu après clic sur un lien

    const navLinks = nav.querySelectorAll("a");


    navLinks.forEach(link=>{


        link.addEventListener("click",()=>{


            nav.classList.remove("active");

            burger.classList.remove("open");


        });


    });


}





/* =====================
HEADER SCROLL
===================== */


const header = document.querySelector(".header");


if(header){


window.addEventListener("scroll",()=>{


    if(window.scrollY > 80){

        header.classList.add("scrolled");

    }else{

        header.classList.remove("scrolled");

    }


});


}





/* =====================
LIGHTBOX
===================== */


const photoBoxes = document.querySelectorAll(".photo");

const lightbox = document.querySelector(".lightbox");

const lightboxImg = document.querySelector(".lightbox img");

const close = document.querySelector(".close");



if(lightbox && lightboxImg){


    photoBoxes.forEach(box => {


        box.addEventListener("click", () => {


            const image = box.querySelector("img");


            if(image){

                lightbox.classList.add("active");

                lightboxImg.src = image.src;

            }


        });


    });



    if(close){


        close.addEventListener("click",()=>{


            lightbox.classList.remove("active");


        });


    }



    lightbox.addEventListener("click",(e)=>{


        if(e.target !== lightboxImg){


            lightbox.classList.remove("active");


        }


    });



    document.addEventListener("keydown",(e)=>{


        if(e.key === "Escape"){


            lightbox.classList.remove("active");


        }


    });


}

/* =====================
SCROLL REVEAL
===================== */


const reveals = document.querySelectorAll(".reveal");


if(reveals.length){



const observer = new IntersectionObserver((entries)=>{


entries.forEach(entry=>{


    if(entry.isIntersecting){


        entry.target.classList.add("active");


    }


});


},{
    threshold:0.15
});



reveals.forEach(element=>{


    observer.observe(element);


});


}







/* =====================
FAQ
===================== */


const faqItems = document.querySelectorAll(".faq-item");



faqItems.forEach(item=>{


const question = item.querySelector(".faq-question");


question.addEventListener("click",()=>{


    // fermer les autres questions

    faqItems.forEach(other=>{

        if(other !== item){

            other.classList.remove("active");

        }

    });



    item.classList.toggle("active");


});


});



});