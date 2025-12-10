    jQuery(document).ready(function($) {
            $('.counter').counterUp({
                delay: 10,
                time: 1000
            });
        });


        $(function(){
          $("#hide").click(function (){
            $(".box").hide(1000 );
          });
          $("#show").click(function(){
            $(".box").show(1000)
          });
          $("#hideshow").click(function(){
            $(".box").toggle(1000)
          });
          $("#slide").click(function(){
            $(".box").slideToggle(1000)
          });
          $("#fade").click(function(){
            $(".box").fadeToggle(1000)
          });
        });

        // Slider Part Start

$('.autoplay').slick({
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 2000,
  prevArrow: '<i class="fa-solid fa-angle-left prev" style="color: #ffffff;"></i>',
  nextArrow: '<i class="fa-solid fa-angle-right next" style="color: #ffffff;"></i>',
  dots: true,
});





        // Slider Part End