  var swiper = new Swiper(".mySwiper", {
    
      slidesPerView: 1,
      spaceBetween: 10,
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
                    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
      breakpoints: {
        640: {
          slidesPerView: 2,
          spaceBetween: 20,
        },

        768: {
          slidesPerView: 4,
          spaceBetween: 40,
        },
        1024: {
          slidesPerView: 3,
          spaceBetween: 30,
        },
      },
    });

let body = document.getElementById("body");
let hero = document.getElementById("hero");
let logo = document.getElementById("logo-changecolor");
let navText = document.getElementById("changecolor");
let navText2 = document.getElementById("changecolor2");
let navText3 = document.getElementById("changecolor3");
let navText4 = document.getElementById("changecolor4");
let navText5 = document.getElementById("changecolor5");
let navText6 = document.getElementById("changecolor6");
let mainText = document.getElementById("changecolor7");
let mainP = document.getElementById("changecolor8");
let serviceText = document.getElementById("changecolor9");
let serviceP = document.getElementById("changecolor10");
let serviceText2 = document.getElementById("changecolor11");
let serviceP2 = document.getElementById("changecolor12");
let serviceText3= document.getElementById("changecolor13");
let serviceP3 = document.getElementById("changecolor14");
let footer1 = document.getElementById("changecolor15");
let footer2 = document.getElementById("changecolor16");
let footer3 = document.getElementById("changecolor17");
let footer4 = document.getElementById("changecolor18");
let footer5 = document.getElementById("changecolor19");
let footer6 = document.getElementById("changecolor20");
let footer7 = document.getElementById("changecolor21");
let footer8 = document.getElementById("changecolor22");
let footer9 = document.getElementById("changecolor23");
let footer10 = document.getElementById("changecolor24");
let foote11 = document.getElementById("changecolor25");
let footer12 = document.getElementById("changecolor26");
let rights = document.getElementById("changecolor27");
let NavToggle = document.getElementById("nav-toggle");
let NavToggleClose = document.getElementById("nav-close");
let darkmodeBtn = document.getElementById("darkmode_Btn");
let whousp = document.getElementById("who_us_p");
let whousp2 = document.getElementById("who_us_p2");

window.onload = function(){

  let isDarkMode = this.localStorage.getItem('darkMode');

  if(isDarkMode === 'true'){

   document.body.classList.add('dark-mode')
    navText.style.color = "white";
    navText2.style.color = "white";
    navText3.style.color = "white";
    navText4.style.color = "white";
    navText5.style.color = "white";
    navText6.style.color = "white";
      mainText.style.color = "white";
    mainP.style.color = "white";
        serviceText.style.color = "#06b93f";
    serviceP.style.color = "#333";
        serviceText2.style.color = "#06b93f";
    serviceP2.style.color = "#333";
            serviceText3.style.color = "#06b93f";
    serviceP3.style.color = "#333";
  NavToggle.style.color = "white";
  NavToggleClose.style.color = "white";
whousp.style.color = "white";
whousp2.style.color = "white";




  } 
  else {
navText.style.color = "#333";
navText2.style.color = "#333";
navText3.style.color = "#333";
navText4.style.color = "#333";
navText5.style.color = "#333";
navText6.style.color = "#333";
    mainText.style.color = "#06b93f";
    mainP.style.color = "#333";
            serviceText.style.color = "#06b93f";
    serviceP.style.color = "#333";
            serviceText2.style.color = "#06b93f";
    serviceP2.style.color = "#333";
            serviceText3.style.color = "#06b93f";
    serviceP3.style.color = "#333";
  NavToggle.style.color = "black";
    NavToggleClose.style.color = "black";
whousp.style.color = "#535353";
whousp2.style.color = "#535353";

 

  }
}




    function ToggleDarkMode(){



body.classList.toggle('dark-mode');


if(body.classList.contains("dark-mode") || hero.classList.contains("dark-mode")){

localStorage.setItem('darkMode' , 'true');


darkmodeBtn.innerHTML = "نهاري";
    navText.style.color = "white";
    navText2.style.color = "white";
    navText3.style.color = "white";
    navText4.style.color = "white";
    navText5.style.color = "white";
    navText6.style.color = "white";
    mainText.style.color = "white";
    mainP.style.color = "white";
    serviceText.style.color = "#06b93f";
    serviceP.style.color = "#333";
        serviceText2.style.color = "#06b93f";
    serviceP2.style.color = "#333";
            serviceText3.style.color = "#06b93f";
    serviceP3.style.color = "#333";
  NavToggle.style.color = "white";
  NavToggleClose.style.color = "white";
whousp.style.color = "white";
whousp2.style.color = "white";
  

} else{
  localStorage.removeItem('darkMode')

navText.style.color = "#333";
navText2.style.color = "#333";
navText3.style.color = "#333";
navText4.style.color = "#333";
navText5.style.color = "#333";
navText6.style.color = "#333";
    mainText.style.color = "#06b93f";
    mainP.style.color = "#333";
        serviceText.style.color = "#06b93f";
    serviceP.style.color = "#333";
            serviceText2.style.color = "#06b93f";
    serviceP2.style.color = "#333";
                serviceText3.style.color = "#06b93f";
    serviceP3.style.color = "#333";
  NavToggle.style.color = "black";
  NavToggleClose.style.color = "black";
darkmodeBtn.innerHTML = "الليلي";
whousp.style.color = "#535353";
whousp2.style.color = "#535353";



}



    }


const navMenu = document.getElementById('nav-menu'),
      navToggle = document.getElementById('nav-toggle'),
      navClose = document.getElementById('nav-close')

/* Menu show */
if(navToggle){
   navToggle.addEventListener('click', () =>{
      navMenu.classList.add('show-menu')
   })
}

/* Menu hidden */
if(navClose){
   navClose.addEventListener('click', () =>{
      navMenu.classList.remove('show-menu')
   })
}













