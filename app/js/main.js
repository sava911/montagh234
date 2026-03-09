$(function () {
  const tabs = document.querySelectorAll(".tab");
  const contents = document.querySelectorAll(".content");

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => {
      tabs.forEach((tab) => {
        tab.classList.remove("active");
      });
      contents.forEach((content) => {
        content.classList.remove("active");
      });
      tab.classList.add("active");
      contents[index].classList.add("active");
    });
  });

  // slider
  $('.center').slick({
    centerMode: true,
    dots: true,
    centerPadding: '60px',
    slidesToShow: 3,
    autoplay: true,
    autoplaySpeed: 5000,
    prevArrow: '<button class="slider-arrow arrow__prev"><img  src="images/icons/arrow.svg" alt=""></button>',
    nextArrow: '<button class="slider-arrow arrow__nex"><img  src="images/icons/arrow-left.svg" alt=""></button>',
    responsive: [
      {
        breakpoint: 768,
        settings: {
          arrows: false,
          centerMode: true,
          centerPadding: '40px',
          slidesToShow: 3
        }
      },
      {
        breakpoint: 480,
        settings: {
          arrows: false,
          centerMode: true,
          centerPadding: '40px',
          slidesToShow: 1
        }
      }
    ]
  });

})