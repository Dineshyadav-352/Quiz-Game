const quizData = [
    {
        question: "What is the national animal of India?",
        options: ["Lion", "Tiger", "Elephant", "Leopard"],
        answer: 1
    },
    {
        question: "Which festival is known as the Festival of Lights?",
        options: ["Holi", "Diwali", "Eid", "Pongal"],
        answer: 1
    },
    {
        question: "What is the national flower of India?",
        options: ["Rose", "Lotus", "Sunflower", "Lily"],
        answer: 1
    },
    {
        question: "Which language uses Devanagari script?",
        options: ["Tamil", "Telugu", "Hindi", "Urdu"],
        answer: 2
    },
    {
        question: "Who is the Father of the Nation?",
        options: ["Nehru", "Gandhi", "Bose", "Ambedkar"],
        answer: 1
    },
    {
        question: "What is the national bird of India?",
        options: ["Peacock", "Eagle", "Parrot", "Swan"],
        answer: 0
    },
    {
        question: "Which dance originated in Tamil Nadu?",
        options: ["Kathak", "Bharatanatyam", "Odissi", "Kuchipudi"],
        answer: 1
    },
    {
        question: "Which festival uses colors?",
        options: ["Diwali", "Holi", "Navratri", "Onam"],
        answer: 1
    },
    {
        question: "Which monument is the Symbol of Love?",
        options: ["Red Fort", "Qutub Minar", "Taj Mahal", "Charminar"],
        answer: 2
    },
    {
        question: "When is Independence Day celebrated?",
        options: ["26 Jan", "15 Aug", "2 Oct", "14 Nov"],
        answer: 1
    }
];

let currentQuestion = 0;
let userAnswers = [];

function loadQuestion() {
    const q = quizData[currentQuestion];
    document.getElementById("question").innerText =
        (currentQuestion + 1) + ". " + q.question;

    const optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";

    q.options.forEach((option, index) => {
        const label = document.createElement("label");
        label.innerHTML = `
            <input type="radio" name="option" value="${index}"
            ${userAnswers[currentQuestion] === index ? "checked" : ""}>
            ${option}
        `;
        optionsDiv.appendChild(label);
    });
}

function saveAnswer() {
    const selected = document.querySelector('input[name="option"]:checked');
    if (selected) {
        userAnswers[currentQuestion] = parseInt(selected.value);
    }
}

function clearOption() {
    const selected = document.querySelector('input[name="option"]:checked');
    if (selected) {
        selected.checked = false;
        userAnswers[currentQuestion] = undefined;
    }
}

function nextQuestion() {
    saveAnswer();
    if (currentQuestion < quizData.length - 1) {
        currentQuestion++;
        loadQuestion();
    }
}

function prevQuestion() {
    saveAnswer();
    if (currentQuestion > 0) {
        currentQuestion--;
        loadQuestion();
    }
}

function submitQuiz() {
    saveAnswer();
    let score = 0;

    quizData.forEach((q, i) => {
        if (userAnswers[i] === q.answer) {
            score++;
        }
    });

    document.getElementById("quiz").style.display = "none";
    document.querySelector(".buttons").style.display = "none";

    const result = document.getElementById("result");
    result.style.display = "block";
    result.innerHTML = `🎉 Your Score: <b>${score} / ${quizData.length}</b>`;
}

loadQuestion();
