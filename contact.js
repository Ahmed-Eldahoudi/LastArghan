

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
        serviceText.style.color = "white";
    serviceP.style.color = "white";
        serviceText2.style.color = "white";
    serviceP2.style.color = "white";
            serviceText3.style.color = "white";
    serviceP3.style.color = "white";
  NavToggle.style.color = "white";
  NavToggleClose.style.color = "white";





  } 
  else {
navText.style.color = "#333";
navText2.style.color = "#333";
navText3.style.color = "#333";
navText4.style.color = "#333";
navText5.style.color = "#333";
navText6.style.color = "#333";
    mainText.style.color = "#122853";
    mainP.style.color = "#333";
            serviceText.style.color = "#122853";
    serviceP.style.color = "#333";
            serviceText2.style.color = "#122853";
    serviceP2.style.color = "#333";
            serviceText3.style.color = "#122853";
    serviceP3.style.color = "#333";
  NavToggle.style.color = "black";
    NavToggleClose.style.color = "black";

 

  }
}




    function ToggleDarkMode(){



body.classList.toggle('dark-mode');


if(body.classList.contains("dark-mode") || hero.classList.contains("dark-mode")){

localStorage.setItem('darkMode' , 'true');



    navText.style.color = "white";
    navText2.style.color = "white";
    navText3.style.color = "white";
    navText4.style.color = "white";
    navText5.style.color = "white";
    navText6.style.color = "white";
    mainText.style.color = "white";
    mainP.style.color = "white";
    serviceText.style.color = "white";
    serviceP.style.color = "white";
        serviceText2.style.color = "white";
    serviceP2.style.color = "white";
            serviceText3.style.color = "white";
    serviceP3.style.color = "white";
  NavToggle.style.color = "white";
  NavToggleClose.style.color = "white";

} else{
  localStorage.removeItem('darkMode')

navText.style.color = "#333";
navText2.style.color = "#333";
navText3.style.color = "#333";
navText4.style.color = "#333";
navText5.style.color = "#333";
navText6.style.color = "#333";
    mainText.style.color = "#122853";
    mainP.style.color = "#333";
        serviceText.style.color = "#122853";
    serviceP.style.color = "#333";
            serviceText2.style.color = "#122853";
    serviceP2.style.color = "#333";
                serviceText3.style.color = "#122853";
    serviceP3.style.color = "#333";
  NavToggle.style.color = "black";
  NavToggleClose.style.color = "black";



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







































const translation3 = {

ar:{

page3_nav1:"الرئيسية",
page3_nav2:"تعريف عنا",
page3_nav3:"منتجاتنا",
page3_nav4:"خدماتنا",
page3_nav5:"قسم الاستعلامات",
page3_nav6:"تواصل معنا",

logo3:"الكنز الطبية",

darkModeBtn :"الوضع الليلي",
Main_title : "تواصل معنا",
Main_p :"نحرص على الرد بسرعة وتوفير أفضل تجربة تواصل لعملائنا وشركائنا.",

homepage_btn:"الرئيسية",

why_choose_title:"لماذا تختارنا ؟",
box1_title: "التزام بالمعايير والجودة",
box1_p :"نستورد منتجات طبية معتمدة عالميًا ونضمن مطابقتها لمعايير السلامة والجودة.",

box2_title:"موثوقية وسرعة في التوريد",

box2_p :"نوفّر توريدًا منتظمًا وسريعًا يضمن وصول المنتجات دون تأخير أو انقطاع.",

box3_title :"خبرة ودعم متخصص",

box3_p :"فريق محترف يقدّم استشارات ودعمًا فنيًا لضمان أفضل الحلول للعملاء.",

appiontment_btn :"احجز موعد",

contact_title :"تواصل معنا",

contact_p :"يسعدنا استقبال استفساراتكم وطلباتكم على مدار الساعة. فريق خدمة العملاء جاهز لتقديم الدعم وتزويدكم بكل المعلومات التي تحتاجونها حول الأدوية والمستلزمات والخدمات التي نوفرها.",

call_us2 :"اتصل بنا الان :",

email_us2:"البريد الالكتروني :",

location_us : "موقعنا ومقرنا :",

location_map2 :"ليبيا - طرابلس - طرابلس",

reserve_title :"احجز موعد الان",

reserve_btn :"ارسال",

footer_title :"شركة الكنز الطبية",

footer_p :"نحرص على الرد بسرعة وتوفير أفضل تجربة تواصل لعملائنا وشركائنا.",

navigation_title :"روابط",


changecolor15 :"الرئيسية",
changecolor16 :"تعريف عنا",
changecolor17 :"منتجاتنا",
changecolor18 :"خدماتنا",
changecolor19 :"قسم الاستعلامات",
changecolor20 :"تواصل معنا",

changecolor27:"جميع الحقوق محفوظة عند شركة الكنز الطبية 2025@",


},

en: {

page3_nav1:"Home",
  page3_nav2:"About us",
page3_nav3:"products",
page3_nav4:"services",
page3_nav5:"information department",
page3_nav6:"Conatct us",

logo3:"Alkanz Medical",

darkModeBtn :"Dark Mode",
Main_title : "Contact Us",

Main_p :"We are committed to responding quickly and providing the best communication experience for our customers and partners.",

homepage_btn:"Home Page",

why_choose_title:"Why Choose Us ?",

box1_title: "Commitment to standards and quality",

box1_p :"We import internationally certified medical products and ensure they meet safety and quality standards.",

box2_title:"Reliable and fast delivery",

box2_p :"We provide a regular and fast supply that ensures products arrive without delay or interruption.",

box3_title :"Expertise and specialized support",

box3_p :"A professional team provides consultations and technical support to ensure the best solutions for clients.",

appiontment_btn :"Book an appointment",

contact_title :" Contact Us",

contact_p :"We are happy to receive your inquiries and requests around the clock. Our customer service team is ready to provide support and all the information you need about the medications, supplies, and services we offer.",

call_us2 :"call us now :",

email_us2 :"Email :",

location_us : "Our location and headquarters :",

location_map2 :"Libya - Tripoli - Tripoli",

reserve_title :"Book an appointment Now",

reserve_btn :"send",

footer_title :"Alkanz medical Company",

footer_p :"We are committed to responding quickly and providing the best communication experience for our customers and partners.",

navigation_title :"Navigations",



changecolor15 :"Home",
changecolor16 :"About us",
changecolor17 :"products",
changecolor18 :"services",
changecolor19 :"information department",
changecolor20 :"contact us",

changecolor27:"All rights reserved to Al-Kanz Medical Company © 2025",



}

}


const languageSelector3 = document.getElementById("languageselector3");

let page3_nav1 = document.getElementById("page3_nav1");
let page3_nav2 = document.getElementById("page3_nav2");
let page3_nav3 = document.getElementById("page3_nav3");
let page3_nav4 = document.getElementById("page3_nav4");
let page3_nav5 = document.getElementById("page3_nav5");
let page3_nav6 = document.getElementById("page3_nav6");

let logo3 = document.getElementById("logo3");
let darkModeBtn = document.getElementById("darkModeBtn");

let Main_title = document.getElementById("changecolor7");
let Main_p = document.getElementById("changecolor8");
let homepage_btn = document.getElementById("homepage_btn");
let why_choose_title = document.getElementById("why_choose_title");

let box1_title = document.getElementById("box1_title");
let box1_p = document.getElementById("box1_p");

let box2_title = document.getElementById("box2_title");

let box2_p = document.getElementById("box2_p");

let box3_title = document.getElementById("box3_title");

let box3_p = document.getElementById("box3_p");

let appiontment_btn = document.getElementById("appiontment_btn");

let contact_title = document.getElementById("contact_title");

let contact_p = document.getElementById("contact_p");

let call_us2 = document.getElementById("call_us2");

let email_us2 = document.getElementById("email_us2");

let location_us = document.getElementById("location_us");

let location_map2 = document.getElementById("location_map2");
let reserve_title = document.getElementById("reserve_title");

let reserve_btn = document.getElementById("reserve_btn");

let footer_title = document.getElementById("footer_title");

let footer_p = document.getElementById("footer_p");

let navigation_title = document.getElementById("navigation_title");




let changecolor15 = document.getElementById("changecolor15");
let changecolor16 = document.getElementById("changecolor16");
let changecolor17 = document.getElementById("changecolor17");
let changecolor18 = document.getElementById("changecolor18");
let changecolor19 = document.getElementById("changecolor19");
let changecolor20 = document.getElementById("changecolor20");

let changecolor27 = document.getElementById("changecolor27");








let why_choose_us = document.getElementById("why_choose_us")
let footer = document.getElementById("footer")
let header = document.getElementById("header");




languageSelector3.addEventListener("change", (event) => {

setLanguage3(event.target.value)


})

const setLanguage3 = (language) => {

if(language == "ar"){


page3_nav1.innerHTML = translation3.ar.page3_nav1;
page3_nav2.innerHTML = translation3.ar.page3_nav2;
page3_nav3.innerHTML = translation3.ar.page3_nav3;
page3_nav4.innerHTML = translation3.ar.page3_nav4;
page3_nav5.innerHTML = translation3.ar.page3_nav5;
page3_nav6.innerHTML = translation3.ar.page3_nav6;

logo3.innerHTML = translation3.ar.logo3;

darkModeBtn.innerHTML = translation3.ar.darkModeBtn;
Main_title.innerHTML = translation3.ar.Main_title;
Main_p.innerHTML = translation3.ar.Main_p;

homepage_btn.innerHTML = translation3.ar.homepage_btn;
why_choose_title.innerHTML = translation3.ar.why_choose_title;

box1_title.innerHTML = translation3.ar.box1_title;
box1_p.innerHTML = translation3.ar.box1_p;

box2_title.innerHTML = translation3.ar.box2_title;

box2_p.innerHTML = translation3.ar.box2_p;

box3_title.innerHTML = translation3.ar.box3_title;
box3_p.innerHTML = translation3.ar.box3_p;

appiontment_btn.innerHTML = translation3.ar.appiontment_btn;

contact_title.innerHTML = translation3.ar.contact_title;

contact_p.innerHTML =translation3.ar.contact_p;

call_us2.innerHTML = translation3.ar.call_us2;
email_us2.innerHTML = translation3.ar.email_us2;

location_us.innerHTML = translation3.ar.location_us;

location_map2.innerHTML = translation3.ar.location_map2;

reserve_title.innerHTML = translation3.ar.reserve_title;

reserve_btn.innerHTML = translation3.ar.reserve_btn;

footer_title.innerHTML = translation3.ar.footer_title;

footer_p.innerHTML = translation3.ar.footer_p;

navigation_title.innerHTML= translation3.ar.navigation_title;

changecolor15.innerHTML = translation3.ar.changecolor15;
changecolor16.innerHTML = translation3.ar.changecolor16;
changecolor17.innerHTML = translation3.ar.changecolor17;
changecolor18.innerHTML = translation3.ar.changecolor18;
changecolor19.innerHTML = translation3.ar.changecolor19;
changecolor20.innerHTML = translation3.ar.changecolor20;

changecolor27.innerHTML = translation3.ar.changecolor27;




why_choose_us.style.direction = "rtl";
footer.style.direction = "rtl";
hero.style.direction = "rtl";
header.style.direction = "rtl";

} else if(language == "en"){

page3_nav1.innerHTML = translation3.en.page3_nav1;
page3_nav2.innerHTML = translation3.en.page3_nav2;
page3_nav3.innerHTML = translation3.en.page3_nav3;
page3_nav4.innerHTML = translation3.en.page3_nav4;
page3_nav5.innerHTML = translation3.en.page3_nav5;
page3_nav6.innerHTML = translation3.en.page3_nav6;

logo3.innerHTML = translation3.en.logo3;
darkModeBtn.innerHTML = translation3.en.darkModeBtn;

Main_title.innerHTML = translation3.en.Main_title;
Main_p.innerHTML = translation3.en.Main_p;
homepage_btn.innerHTML = translation3.en.homepage_btn;
why_choose_title.innerHTML = translation3.en.why_choose_title;

box1_title.innerHTML = translation3.en.box1_title;

box1_p.innerHTML = translation3.en.box1_p;

box2_title.innerHTML = translation3.en.box2_title;

box2_p.innerHTML = translation3.en.box2_p;

box3_title.innerHTML = translation3.en.box3_title;
box3_p.innerHTML = translation3.en.box3_p;

appiontment_btn.innerHTML = translation3.en.appiontment_btn;

contact_title.innerHTML = translation3.en.contact_title;

contact_p.innerHTML =translation3.en.contact_p;

call_us2.innerHTML = translation3.en.call_us2;

email_us2.innerHTML = translation3.en.email_us2;

location_us.innerHTML = translation3.en.location_us;

location_map2.innerHTML = translation3.en.location_map2;

reserve_title.innerHTML = translation3.en.reserve_title;

reserve_btn.innerHTML = translation3.en.reserve_btn;

footer_title.innerHTML = translation3.en.footer_title;

footer_p.innerHTML = translation3.en.footer_p;

navigation_title.innerHTML = translation3.en.navigation_title;



changecolor15.innerHTML = translation3.en.changecolor15;
changecolor16.innerHTML = translation3.en.changecolor16;
changecolor17.innerHTML = translation3.en.changecolor17;
changecolor18.innerHTML = translation3.en.changecolor18;
changecolor19.innerHTML = translation3.en.changecolor19;
changecolor20.innerHTML = translation3.en.changecolor20;

changecolor27.innerHTML = translation3.en.changecolor27;



why_choose_us.style.direction = "ltr";
footer.style.direction = "ltr";
hero.style.direction = "ltr";
header.style.direction = "ltr";
















}

}



