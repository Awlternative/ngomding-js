const sliderTabs = document.querySelectorAll(".slider-tab");

const swiper = new Swiper('.slider-container', {
    effect: "slide",
    speed: 432,
    // autoplay: {delay: 4000}
});

sliderTabs.forEach((tab, index) => {
    tab.addEventListener("click", () => {
        swiper.slideTo(index)
    })
});