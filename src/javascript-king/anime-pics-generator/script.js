const btn = document.getElementById("btn");
const animeImg = document.querySelector(".anime-img");
const animeName = document.querySelector(".anime-name");
const downloadBtn = document.getElementById("download");
const karbitAlert = document.querySelector(".karbit-alert");

let fetchedImages = new Set();
let downloadedImages = new Set();
let logTriggered = false;

const karbitSticker = ["karbit.jpg", "karbit2.jpg", "karbit3.jpg"];

btn.addEventListener("click", async () => {
    try {
        btn.disabled = true;
        btn.innerText = "Loading...";
        animeName.innerHTML = "Updating...";
        animeImg.src = "loading2.svg";

        const response = await fetch("https://api.nekosia.cat/api/v1/images/girl");
        const data = await response.json();

        const url = data.image.original.url;
        animeImg.src = url;
        animeName.innerHTML = `Artist: ${data.attribution.artist.username}`;
        animeName.href = data.attribution.artist.profile;

        fetchedImages.add(url);

        // tampilkan gambar random setelah >3 view & >3 download
        if (!logTriggered && fetchedImages.size > 3 && downloadedImages.size > 3) {
            logTriggered = true;
            showKarbitSticker();
            setTimeout(() => {
                logTriggered = false
                fetchedImages.size = 0;
                downloadedImages.size = 0;
                console.log("karbit sudah mengklaim 3 anime 20 detik yg lalu");
            }, 20000);
        }

    } catch (error) {
        console.error("Failed to fetch anime image:", error);
        animeImg.src = "ryo.jpg";
        animeName.innerHTML = "Failed to load image. Please try again.";
    } finally {
        btn.disabled = false;
        btn.innerText = "Find Other Anime Pics";
    }
});

downloadBtn.addEventListener("click", async () => {
    try {
        const imageURL = animeImg.src;
        if (!imageURL || imageURL.includes("loading") || imageURL.endsWith(".svg")) return;

        const response = await fetch(imageURL, { mode: "cors" });
        const blob = await response.blob();

        const blobUrl = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = blobUrl;
        link.download = "anime-image.jpg";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(blobUrl);

        downloadedImages.add(imageURL);

        if (!logTriggered && fetchedImages.size > 3 && downloadedImages.size > 3) {
            logTriggered = true;
            showKarbitSticker();
            setTimeout(() => {
                logTriggered = false
                fetchedImages.size = 0;
                downloadedImages.size = 0;
                console.log("karbit sudah mengklaim 3 anime 20 detik yg lalu");
            }, 20000);
        }

    } catch (error) {
        console.error("Failed to download image:", error);
    }
});

let lastStickers = [];
let karbitTimeout;

function showKarbitSticker() {
    let randomImg;
    do {
        randomImg = karbitSticker[Math.floor(Math.random() * karbitSticker.length)];
    } while (lastStickers.includes(randomImg) && karbitSticker.length > 2);

    lastStickers.push(randomImg);
    if (lastStickers.length > 2) lastStickers.shift();

    karbitAlert.src = `images/${randomImg}`;
    karbitAlert.style.display = "block";
    downloadBtn.innerHTML = "My Bini";

    clearTimeout(karbitTimeout);

    let remainingTime = 30000;

    const decreaseTime = () => {
        remainingTime -= 8600;
        if (remainingTime <= 0) {
            karbitAlert.style.display = "none";
            clearTimeout(karbitTimeout);
        }
    };

    karbitAlert.onclick = () => {
        decreaseTime();
        karbitAlert.classList.add("damage-effect");

        setTimeout(() => {
            karbitAlert.classList.remove("damage-effect");
        }, 250);
    };


    karbitTimeout = setTimeout(() => {
        karbitAlert.style.display = "none";
    }, remainingTime);
}
