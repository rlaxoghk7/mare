$(document).ready(function(){

    // SWIPER

    var swiper = new Swiper(".con2-slider", {
        effect: 'fade',
        loop: true,
        pagination: {
          el: ".swiper-pagination",
          type: "progressbar",
        },
        navigation: {
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev",
        },
        autoplay:{
            delay: 2500,
        }
    });

    var swiper = new Swiper(".main-slider", {
    effect: 'fade',
    loop: true,
      pagination: {
        el: ".swiper-pagination",
        type: "fraction",
        renderFraction: function (currentClass, totalClass) {
            return '<span class="' + currentClass + '"></span>' + ' <span class="swiper-pagination-line"></span> ' + '<span class="' + totalClass + '"></span>'; }
      },
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
      autoplay:{
        delay: 2500,
      }
    });

    var swiper = new Swiper(".room-content-slider", {
        effect: 'fade',
        loop: true,
        pagination: {
          el: ".swiper-pagination",
          type: "progressbar",
        },
        navigation: {
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev",
        },
        autoplay:{
            delay: 2500,
        }
    });

    var swiper = new Swiper(".about-slider", {
        effect: 'fade',
        loop: true,
        pagination: {
          el: ".swiper-pagination",
        },
        navigation: {
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev",
        },
        autoplay:{
            delay: 2500,
        }
    });
    var swiper = new Swiper(".m-content5", {
        slidesPerView: 1.9,
        spaceBetween: 5,
        pagination: {
            el: ".swiper-pagination",
            type: "fraction",
            renderFraction: function (currentClass, totalClass) {
                return '<span class="' + currentClass + '"></span>' + ' <span class="swiper-pagination-line"></span> ' + '<span class="' + totalClass + '"></span>'; }
          },
        // effect: 'fade',
        // loop: true,
        // autoplay:{
        //     delay: 2500,
        // }
        breakpoints: {
            320: {
              slidesPerView: 1.5,
              spaceBetween: 5,
            },
            480: {
              slidesPerView: 1.9,
              spaceBetween: 5,
            },
            
          },
    });



    // OWL-CAROUSEL
    $(function(){
        $('.owl-carousel').owlCarousel({
            // loop:true,
            margin:10,
            nav:false,
            dots: false,
            autoplay:true,
            autoplayTimeout:3000,
            animateIn: 'fadeIn', // add this
            animateOut: 'fadeOut', // and this
            onInitialized  : counter, //When the plugin has initialized.
            onTranslated : counter,
            responsive:{
                0:{
                    items:1
                },
                600:{
                    items:1
                },
                1000:{
                    items:1
                }
            }
        })
        
        function counter(event) {
            var element   = event.target;         // DOM element, in this example .owl-carousel
             var items     = event.item.count;     // Number of items
             var item      = event.item.index + 1;     // Position of the current item
           
           // it loop is true then reset counter from 1
           if(item > items) {
             item = item - items
           }
           $('.counter').html(item+" <span>|</span> "+items)
         }  

    })
    
  

    Fancybox.bind("[data-fancybox='gallery0']", {
        // Your custom options
    });
    Fancybox.bind("[data-fancybox='gallery1']", {
        // Your custom options
    });
    Fancybox.bind("[data-fancybox='gallery2']", {
        // Your custom options
    });
    Fancybox.bind("[data-fancybox='gallery3']", {
        // Your custom options
    });
    Fancybox.bind("[data-fancybox='gallery4']", {
        // Your custom options
    });
    Fancybox.bind("[data-fancybox='gallery5']", {
        // Your custom options
    });
    Fancybox.bind("[data-fancybox='gallery6']", {
        // Your custom options
    });


    // FLOOR EVENT
    
    var scrT = $(window).scrollTop();
    // console.log(scrT); //스크롤 값 확인용
    $(window).scroll(function(){
        if(scrollY >= $(document).height() - $(window).height()-50){
            $('.top_btn').addClass("on")
        } else {
            $('.top_btn').removeClass("on")
        }
    })


    // PAGE ANIMATION

    $(".animsition").animsition({
        inClass: 'fade-in',
        outClass: 'fade-out',
        inDuration: 1500,
        outDuration: 800,
        linkElement: '.animsition-link',
        // e.g. linkElement: 'a:not([target="_blank"]):not([href^="#"])'
        loading: true,
        loadingParentElement: 'body', //animsition wrapper element
        loadingClass: 'animsition-loading',
        loadingInner: '', // e.g '<img src="loading.svg" />'
        timeout: false,
        timeoutCountdown: 5000,
        onLoadEvent: true,
        browser: [ 'animation-duration', '-webkit-animation-duration'],
        // "browser" option allows you to disable the "animsition" in case the css property in the array is not supported by your browser.
        // The default setting is to disable the "animsition" in a browser that does not support "animation-duration".
        overlay : false,
        overlayClass : 'animsition-overlay-slide',
        overlayParentElement : 'body',
        transition: function(url){ window.location.href = url; }
      });


    //   FACILITY SCROLL
      $(window).on('load', function() {
        var url = $(location).attr('href');
        setTimeout(function(){
          if(url.indexOf("?id=") != -1){
            var id = url.split("?id=");
            var $target = $('#fac' + id[id.length - 1]);
            if($target.length){
              var pos = $target.offset().top - 150;
              $('html, body').animate({scrollTop:pos}, 500);
            }
          }
        },10);
             


      });

      


    $(window).scroll(function(){
      var first = $('.first-scroll').innerHeight();
      if(scrollY > first - 50){
        $('.bottom_btn').addClass("off")
        $('.room_info_btn_wrapper').addClass("on")
      } else{
        $('.bottom_btn').removeClass("off")
        $('.room_info_btn_wrapper').removeClass("on")
      }

    })

    $('.bottom_btn').click(function(){
      var sec = $('.second-scroll').offset().top;
      $('html, body').animate({scrollTop:sec}, 500)
    })
})

 