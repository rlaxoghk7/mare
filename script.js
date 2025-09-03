// var scrollTop = $(window).scrollTop();
// var logoH = $("#logo").outerHeight(true);

// $(window).scroll(function(){
//     scrollTop = $(window).scrollTop();
//     logoH = $("#logo").outerHeight(true);
//     console.log(logoH);
//     if(scrollTop > logoH){
//         $("#hd").addClass("down");
//         $("#wrap").css('padding-top', $("#hd").outerHeight(true)+'px');
//         $("#hd").css({
//             'top': -logoH+'px',
//             'position' : 'fixed'
//         });
//     } else {
//         $("#hd").removeClass("down");
//         $("#hd").css({
//             'top': '0px',
//             'position' : 'relative'
//         });
//         $("#wrap").css('padding-top', '0px');
//     }
// });


const btnMenu = document.querySelector("#btn-menu");
const hd = document.querySelector('#hd');
const mobileNav = document.querySelector(".mobile_nav")

function btnHandler(e){
    let targetElem = e.target;

    targetElem.parentNode.classList.toggle("open");
    targetElem.classList.toggle("open");
}

function hdHanlder(){
    let y = window.scrollY;
    if(y > 200){
        hd.classList.add("down")
    }else{
        hd.classList.remove("down")
    }
}


btnMenu.addEventListener("click", btnHandler)
window.addEventListener('scroll', hdHanlder)



