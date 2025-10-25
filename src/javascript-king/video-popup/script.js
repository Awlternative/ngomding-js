const btn = document.querySelector(".btn");
const closeBtn = document.querySelector(".close-icon");
const videoContainer = document.querySelector(".video-container");
const videoEl = document.querySelector("video");

btn.addEventListener("click", ()=>{
    videoContainer.classList.remove("active");
})

closeBtn.addEventListener("click", ()=>{
    videoContainer.classList.add("active");
    videoEl.pause();
    videoEl.currentTime = 0;
})

