const bgImg = document.getElementById("bg-image");

window.addEventListener("scroll", ()=>{
    updateImage();
})  

function updateImage(){
    bgImg.style.opacity = 1 -window.pageYOffset / 550;
    bgImg.style.backgroundSize = 140 - window.pageYOffset / 20 + "%";
}