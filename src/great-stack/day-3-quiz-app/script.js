const questions = [
    {
        question: "Apa hewan terbesar di dunia?",
        answers: [
            {text: "Hiu", correct: false},
            {text: "Paus Biru", correct: true},
            {text: "Gajah", correct: false},
            {text: "Jerapah", correct: false},
        ]
    },
    {
        question: "Yang mana negara terkecil di dunia?",
        answers: [
            {text: "Bhutan", correct: false},
            {text: "Kota Vatican", correct: true},
            {text: "Nepal", correct: false},
            {text: "Sri lanka", correct: false},
        ]
    },
    {
        question: "Yang mana gurun terbesar di dunia?",
        answers: [
            {text: "Antartika", correct: true},
            {text: "Sahara", correct: false},
            {text: "Gobi", correct: false},
            {text: "Kalihari", correct: false},
        ]
    },
    {
        question: "Yang mana benua terbesar di dunia?",
        answers: [
            {text: "Eropa", correct: false},
            {text: "Australia", correct: false},
            {text: "Amerika", correct: false},
            {text: "Asia", correct: true},
        ]
    },
    {
        question: "Presiden pertama Indonesia",
        answers: [
            {text: "Prabowo", correct: false},
            {text: "Soeharto", correct: false},
            {text: "Jokowi", correct: false},
            {text: "Soekarno", correct: true},
        ]
    },
    {
        question: "Ketika anda dirampok, apa yang harus anda lakukan",
        answers: [
            {text: "Bunuh orang yang merampok anda", correct: true},
            {text: "Kabur dengan meninggalkan barang", correct: true},
            {text: "Lawan satu versus satu", correct: true},
            {text: "Diam saja", correct: false},
        ]
    },
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Lanjut";
    showQuestion();
}

function showQuestion(){
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);  
        if(answer.correct){
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click", selectAnswer);
    })
}

function resetState(){
    nextButton.style.display = "none"
    while(answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e){
    const seletedBtn = e.target;
    const isCorrect =  seletedBtn.dataset.correct === "true";
    if(isCorrect){
        seletedBtn.classList.add("correct");
        score++;
    }else{
        seletedBtn.classList.add("incorrect");
    }
    Array.from(answerButtons.children).forEach(button => {
        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        }
        button.disabled = true;
    });
    nextButton.style.display = "block";
}

function showScore(){
    resetState();
    questionElement.innerHTML = `Nilai kamu ${score} dari ${questions.length} pertanyaan!`;
    nextButton.innerHTML = "Main Lagi"; 
    nextButton.style.display = "block";
}

function handleNextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length){
        showQuestion();
    }else{
        showScore();
    }
}

nextButton.addEventListener("click", ()=>{
    if(currentQuestionIndex < questions.length){
        handleNextButton();
    }else{
        startQuiz();
    }
})

startQuiz();