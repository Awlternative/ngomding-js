const btn = document.getElementById("btn");
const animeContainer = document.querySelector(".anime-container");
const animeImg  = document.querySelector(".anime-img");
const animeName = document.querySelector(".anime-name");
const downloadBtn = document.getElementById("download");

btn.addEventListener("click", async () => {
    try {
        btn.disabled = true;
        btn.innerText = "Loading...";
        animeName.innerHTML = "Updating...";
        animeImg.src = "loading2.svg";
        const response = await fetch("https://api.nekosia.cat/api/v1/images/girl");
        const data = await response.json();
        btn.disabled = false;
        btn.innerText = "Find Other Anime Pics";
        animeImg.src = data.image.original.url;
        animeName.innerHTML = `Artist: ${data.attribution.artist.username}`;;
        animeName.href = data.attribution.artist.profile;
    } catch (error) {
        console.error("Failed to fetch anime image:", error);
        btn.disabled = false;
        btn.innerText = "Find Other Anime Pics";
        animeImg.src = "ryo.jpg";
        animeName.innerHTML = "Failed to load image. Please try again.";
    }finally {
        btn.disabled = false;
    }
})

downloadBtn.addEventListener("click", async () => {
    try {
        const imageURL = animeImg.src;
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
    } catch (error) {
        console.error("Failed to download image:", error);
    }
});

