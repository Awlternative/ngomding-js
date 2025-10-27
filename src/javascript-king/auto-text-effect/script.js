const container = document.querySelector(".container");

const careers = ["Software Engineer","Programmer", "Web Developer", "Mobile Developer", "Mahasiswa"]

let careerIndex = 0;

let characterIndex = 0;

updateText()

function updateText(){
    characterIndex++
    container.innerHTML = `
    <h1> ${careers[careerIndex].slice(0,2) === "Ma" ? "Saya seorang" : "Aku seorang"} ${careers[careerIndex].slice(0,characterIndex)} </h1>
    `;
    if(characterIndex === careers[careerIndex].length){
        careerIndex++
        characterIndex = 0
        setTimeout(updateText,1350)
    }else{
        setTimeout(updateText,150)
    }

    if(careerIndex === careers.length)
    {
        careerIndex = 0;
    }
}
