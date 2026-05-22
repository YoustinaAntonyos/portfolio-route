// ^ Write your JavaScript code here
var btnDark = document.getElementById("theme-toggle-button");
var mode = document.querySelector(".dark");
var nextTestimonial = document.querySelector("#next-testimonial");
var prevTestimonial = document.querySelector("#prev-testimonial");
var carousel = document.querySelector("#testimonials-carousel");
var card = Array.from(document.querySelectorAll(".testimonial-card"));
var currentIndex = 0;


btnDark.addEventListener("click", function (e) {

    mode.classList.toggle("dark");

})


// testimonials carousel
// for(var i = 0; i < carousel.length; i++){
//     carousel[i].addEventListener("click", function(e){
//     console.log( "hello");


//     })
// }
// var i = 0;
// // for(var i = 0; i < carousel.length; i++){
// for (i ; i < card.length; i++) {

//     console.log("bbbb", card[i]);

//     prevTestimonial.addEventListener("click", function (e) {
//         // console.log("hello target", e.target);
//         // console.log("card", card);
//         // console.log("carousel.length", carousel.length);
//         // console.log("carousel", carousel);
//         cardIndex = card[];
//         console.log("cccccccc", cardIndex);

//         // carouselIndex = carousel.indexOf(e.target)
//         // console.log(carouselIndex);

//         // nextSlide();

//     })
//     // carousel[i].nextElementSibling.classList

// }


// testimonials cards
nextTestimonial.addEventListener("click", function (e) {
    // Move to next testimonial
    currentIndex += 1;
    if (currentIndex == card.length) {
        currentIndex = 0;
    }

//    if (currentIndex > c) {
        // currentIndex = card.length;
        updateRightCarousel();

    // }
});

function updateRightCarousel() {
    console.log("currentIndex right:", currentIndex);

    carousel.style.transform = `translateX(${currentIndex * 33}%)`;
}

prevTestimonial.addEventListener("click", function (e) {
    // Move to previous testimonial
    currentIndex -= 1;
    if (currentIndex < 0) {
        currentIndex = card.length - 1;
    }

    // if (currentIndex != card.length) {
    //     currentIndex = 0;
        updateLeftCarousel();

    // }
});

function updateLeftCarousel() {
    console.log("currentIndex left:", currentIndex);
    carousel.style.transform = `translateX(-${currentIndex * 33}%)`;
}


// my projects cards 
var webActiveBtn = document.querySelector(".webActiveBtn");
var portfolioItems = document.querySelectorAll(".portfolio-item");
var webTrue = document.querySelectorAll(".webTrue");
var allCategoriesBtn = document.querySelector(".allCategoriesBtn");

allCategoriesBtn.addEventListener("click", function (e) {

    portfolioItems.forEach(function(item){
        item.classList.remove("hidden");
        
    });
   
});

webActiveBtn.addEventListener("click", function (e) {

    portfolioItems.forEach(function(item){
        item.classList.add("hidden");
        
    });
    webTrue.forEach(function(item){
        item.classList.remove("hidden");
    });
    // webActiveBtn.classList.add("active");
    // allCategoriesBtn.classList.remove("active");
});

var mobAppBtn = document.querySelector(".mobAppBtn");
var appTrue = document.querySelectorAll(".appTrue")
mobAppBtn.addEventListener("click", function (e) {

    portfolioItems.forEach(function(item){
        item.classList.add("hidden");
        
    });
    appTrue.forEach(function(item){
        item.classList.remove("hidden");
    });
});

var designBtn = document.querySelector(".designBtn");
var designTrue = document.querySelectorAll(".designTrue");
designBtn.addEventListener("click", function (e) {

    portfolioItems.forEach(function(item){
        item.classList.add("hidden");
        
    });
    designTrue.forEach(function(item){
        item.classList.remove("hidden");
    });
});

var digitalMarketingBtn = document.querySelector(".digitalMarketingBtn");
var dgTrue = document.querySelectorAll(".dgTrue");
digitalMarketingBtn.addEventListener("click", function (e) {

    portfolioItems.forEach(function(item){
        item.classList.add("hidden");
        
    });
    dgTrue.forEach(function(item){
        item.classList.remove("hidden");
    });
});



// setting sidebar 
// var settingBtn = document.querySelector("#settings-toggle");
// var sidebar = document.querySelector("#settings-sidebar");
// settingBtn.addEventListener("click", function(e) {
//     if (sidebar.classList.contains("d-none")) {
//         sidebar.classList.remove("d-none");
//         sidebar.classList.add("d-flex");
//         sidebar.setAttribute("aria-hidden", "false");
//     } else {
//         sidebar.classList.remove("d-flex");
//         sidebar.classList.add("d-none");
//         sidebar.setAttribute("aria-hidden", "true");
//     }
// });
document.addEventListener("DOMContentLoaded", function () {

    var settingBtn = document.querySelector("#settings-toggle");
    var closeBtn = document.querySelector("#close-settings");
    var sidebar = document.querySelector("#settings-sidebar");
    var alxBtn = document.querySelector("#alxBtn");
    var fontDefault = document.querySelector(".fontDefault");
    var cairoBtn = document.querySelector("#cairoBtn");
    var resetBtn = document.querySelector("#reset-settings");

    // Open sidebar
    settingBtn.addEventListener("click", function (e) {

        sidebar.classList.remove("translate-x-full");
        sidebar.setAttribute("aria-hidden", "false");

    });

    alxBtn.addEventListener("click",function(e){
        document.body.style.fontFamily = "Alexandria, sans-serif";        
    })
    fontDefault.addEventListener("click",function(e){
        document.body.style.fontFamily = "Tajawal, sans-serif";        
    })
    cairoBtn.addEventListener("click",function(e){
        document.body.style.fontFamily = "cairo, sans-serif";        
    })
    resetBtn.addEventListener("click", function(e){
        document.body.style.fontFamily = "Tajawal, sans-serif";        
    })

    // Close sidebar
    closeBtn.addEventListener("click", function (e) {

        sidebar.classList.add("translate-x-full");
        sidebar.setAttribute("aria-hidden", "true");

    });

});


// active navbar
document.addEventListener("scroll", function(e){
    // console.log(scrollY);
    if(scrollY < 600){
        document.querySelector("#mainNave").classList.add("active")
        document.querySelector("#myNave").classList.remove("active")
        document.querySelector("#workNave").classList.remove("active")
        document.querySelector("#experianceNav").classList.remove("active")
        document.querySelector("#testmoialNav").classList.remove("active")
        document.querySelector("#contactNav").classList.remove("active")

    } else if(scrollY >= 600 && scrollY < 1850){
        document.querySelector("#myNave").classList.add("active")
        document.querySelector("#mainNave").classList.remove("active")
        document.querySelector("#workNave").classList.remove("active")

    }else if(scrollY >= 1850 && scrollY < 2500){
        document.querySelector("#workNave").classList.remove("active")
        document.querySelector("#myNave").classList.remove("active")
        document.querySelector("#mainNave").classList.remove("active")

    }else  if(scrollY >= 2800 && scrollY < 5000){
        document.querySelector("#workNave").classList.add("active")
        document.querySelector("#experianceNav").classList.remove("active")

    }else  if(scrollY >= 5000 && scrollY < 7000){
        document.querySelector("#experianceNav").classList.add("active")
        document.querySelector("#workNave").classList.remove("active")
        document.querySelector("#testmoialNav").classList.remove("active")

    }else  if(scrollY >= 7000 && scrollY < 8600){
        document.querySelector("#testmoialNav").classList.add("active")
        document.querySelector("#experianceNav").classList.remove("active")
        document.querySelector("#contactNav").classList.remove("active")

    }else  if(scrollY >= 8600 ){
        document.querySelector("#contactNav").classList.add("active")
        document.querySelector("#testmoialNav").classList.remove("active")
    }
})


