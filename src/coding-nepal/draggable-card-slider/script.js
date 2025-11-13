const wrapper = document.querySelector(".wrapper");
const carousel = document.querySelector(".carousel");
const arrowBtns = document.querySelectorAll(".wrapper i");
const firstCardWidth = carousel.querySelector(".card").offsetWidth;
const carouselChildrens = [...carousel.children];

let isDragging = false, startX, startScrollLeft, timeoutId;

let cardPerView = Math.round(carousel.offsetWidth / firstCardWidth);

//Insert copies o the last few cards to begining of carousel
carouselChildrens.slice(-cardPerView).reverse().forEach(card => {
    carousel.insertAdjacentHTML("afterbegin", card.outerHTML);
});
carouselChildrens.slice(0, cardPerView).forEach(card => {
    carousel.insertAdjacentHTML("beforeend", card.outerHTML);
});

//event buttons
arrowBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    carousel.scrollLeft += btn.id === "left" ? -firstCardWidth : firstCardWidth;
  });
});

const dragStart = (e) => {
    isDragging = true;
    carousel.classList.add("dragging");

    //record initial cursor and sctoll postion
    startX = e.pageX;
    startScrollLeft = carousel.scrollLeft;
}

const dragging = (e) => {
    if (!isDragging) return;
    //update scroll position
    carousel.scrollLeft = startScrollLeft - (e.pageX - startX);

}

const dragStop = () => {
    isDragging = false;
    carousel.classList.remove("dragging");

    
}

const autoPlay = () => {
    if(window.innerWidth < 800) return;
    timeoutId = setTimeout(()=>carousel.scrollLeft += firstCardWidth, 2500)
}



const infiniteScroll = () => {
  const maxScrollLeft = carousel.scrollWidth - carousel.offsetWidth;

  // jika sudah sampai paling kiri (clone area kiri)
  if (carousel.scrollLeft <= 0) {
    carousel.classList.add("no-transition");
    // lompat ke area konten asli bagian kanan
    carousel.scrollLeft = maxScrollLeft - (cardPerView * firstCardWidth);
    carousel.classList.remove("no-transition");
  }

  // jika sudah sampai paling kanan (clone area kanan)
  else if (carousel.scrollLeft >= maxScrollLeft - 1) {
    carousel.classList.add("no-transition");
    // lompat ke area konten asli bagian kiri
    carousel.scrollLeft = cardPerView * firstCardWidth;
    carousel.classList.remove("no-transition");
  }

  clearTimeout(timeoutId);
  if (!wrapper.matches(":hover")) autoPlay();
};

autoPlay();

carousel.addEventListener("mousedown", dragStart);
carousel.addEventListener("mousemove", dragging);
document.addEventListener("mouseup", dragStop);
carousel.addEventListener("scroll", infiniteScroll);
wrapper.addEventListener("mouseenter",() => clearTimeout(timeoutId));
wrapper.addEventListener("mouseleave", autoPlay);