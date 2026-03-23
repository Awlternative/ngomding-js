const contextMenu = document.querySelector(".wrapper");
shareMenu = contextMenu.querySelector(".share-menu");

document.addEventListener("contextmenu", e => {
    e.preventDefault();

    let x = e.offsetX, y = e.offsetY;
    winWidth = window.innerWidth,
    winHeight = window.innerHeight,
    cmWidth = contextMenu.offsetWidth;
    cmHeight = contextMenu.offsetHeight;

    //menyesuaikan share menu
    if(x > (winWidth - cmWidth - shareMenu.offsetWidth)) {
        shareMenu.style.left = "-200px";
    }else{
        shareMenu.style.left = "";
        shareMenu.style.right = "-200px";
    }

    //menyesuaikan posisi contextMenu, posisi x tidak lebih dari panjang layar yang dikurangi panjang elemen, karena sisanya akan diisi elemen jika tidak akan overflow
    x = x > winWidth - cmWidth ? winWidth - cmWidth: x;
    y = y > winHeight - cmHeight ? winHeight - cmHeight: y;

    contextMenu.style.left = `${x}px`;
    contextMenu.style.top = `${y}px`;
    contextMenu.style.visibility = "visible";
})

document.addEventListener("click", () => contextMenu.style.visibility = "hidden");