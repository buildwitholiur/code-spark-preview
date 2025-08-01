document.addEventListener("DOMContentLoaded", function () {
  // Hero Slider
  var swiperHero = new Swiper(".swiper--hero", {
    slidesPerView: 1,
    spaceBetween: 20,
    speed: 800,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
    },
    navigation: {
      nextEl: ".hero__slider-btn--next",
      prevEl: ".hero__slider-btn--prev",
    },
  });

  // HAMBURGER MENU TOGGLER
  document.querySelectorAll(".navbar__toggler").forEach((toggler) => {
    toggler.addEventListener("click", () => {
      const headerArea = toggler.closest(".header");
      headerArea.classList.toggle("header--active");
      toggler.classList.toggle("change");
      document.body.classList.toggle("overflow-hidden");
    });
  });
});
