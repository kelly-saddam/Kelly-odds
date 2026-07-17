/* ==========================================
   KELLY ODDS
   script.js
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    console.log("Kelly Odds Website Loaded Successfully!");

    /* ==========================
       Smooth Scroll
    ========================== */

    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {

        link.addEventListener("click", function(e){

            e.preventDefault();

            const target = document.querySelector(this.getAttribute("href"));

            if(target){

                target.scrollIntoView({

                    behavior:"smooth"

                });

            }

        });

    });

    /* ==========================
       Header Shadow
    ========================== */

    const header = document.querySelector("header");

    window.addEventListener("scroll", () => {

        if(window.scrollY > 50){

            header.style.boxShadow =
            "0 8px 20px rgba(0,0,0,.25)";

        }

        else{

            header.style.boxShadow =
            "0 5px 20px rgba(0,0,0,.15)";

        }

    });

    /* ==========================
       Fade In Cards
    ========================== */

    const cards = document.querySelectorAll(
        ".prediction-card,.result-card,.feature"
    );

    const observer = new IntersectionObserver(entries=>{

        entries.forEach(entry=>{

            if(entry.isIntersecting){

                entry.target.style.opacity="1";

                entry.target.style.transform="translateY(0)";

            }

        });

    });

    cards.forEach(card=>{

        card.style.opacity="0";

        card.style.transform="translateY(40px)";

        card.style.transition=".6s";

        observer.observe(card);

    });

});

/* ==========================================
   Scroll To Top Button
========================================== */

const topButton = document.createElement("button");

topButton.innerHTML = "⬆";

topButton.id = "topBtn";

document.body.appendChild(topButton);

topButton.style.position="fixed";
topButton.style.bottom="25px";
topButton.style.right="25px";
topButton.style.width="55px";
topButton.style.height="55px";
topButton.style.border="none";
topButton.style.borderRadius="50%";
topButton.style.background="#0057d9";
topButton.style.color="white";
topButton.style.fontSize="22px";
topButton.style.cursor="pointer";
topButton.style.display="none";
topButton.style.boxShadow="0 5px 20px rgba(0,0,0,.25)";
topButton.style.zIndex="999";

window.addEventListener("scroll",()=>{

    if(window.scrollY>300){

        topButton.style.display="block";

    }

    else{

        topButton.style.display="none";

    }

});

topButton.onclick=function(){

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

};

