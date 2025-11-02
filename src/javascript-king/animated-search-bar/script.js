const searchBarContainer= document.querySelector(".search-bar-container");
const magnifer = document.querySelector(".magnifier");

magnifer.addEventListener("click", ()=>{
    searchBarContainer.classList.toggle("deactive");
})