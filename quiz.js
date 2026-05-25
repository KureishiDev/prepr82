const fullData = [
    {
        term: "What Check Point tool is used to automatically update Check Point products for the Gaia OS?",
        options: [
            "Check Point INSPECT Engine",
            "Check Point Upgrade Installation Service",
            "Check Point Update Engine",
            "Check Point Upgrade Service Engine (CPUSE)"
        ],
        def: "Check Point Upgrade Service Engine (CPUSE)" // Essa DEVE ser a resposta correta idêntica à opção
    }
];
let targetQuestions = 60;
let quizQuestions = [];
let userAnswers = {}; 
let currentQuestionIndex = 0;

document.addEventListener('DOMContentLoaded', () => {
    if (typeof fullData === 'undefined' || fullData.length === 0) {
        alert("Erro fatal: data.js não carregado ou vazio.");
        return;
    }
});

window.initQuiz = function(amount) {
    targetQuestions = amount > fullData.length ? fullData.length : amount; // Evita quebrar se tiver pouca questão
    const lobby = document.getElementById('quiz-lobby');
    const game = document.getElementById('game-ui');
    
    if (lobby && game) {
        lobby.classList.add('hidden');
        game.classList.remove('hidden');
        startQuiz();
    }
}

function startQuiz() {
    // Embaralha o banco de questões
    const shuffledData = [...fullData].sort(() => 0.5 - Math.random());
    quizQuestions = shuffledData.slice(0, targetQuestions);
    
    // Embaralha as alternativas de cada questão
    quizQuestions.forEach(item => {
        if(item.options) {
            item.shuffledOptions = [...item.options].sort(() => 0.5 - Math.random());
        } else {
            console.error("Falta a array 'options' na questão:", item.term);
        }
    });

    currentQuestionIndex = 0;
    renderQuestion(); 
}

function renderQuestion() {
    const container = document.getElementById('quiz-container');
    const item = quizQuestions[currentQuestionIndex];
    
    const progressPercent = ((currentQuestionIndex) / targetQuestions) * 100;
    document.getElementById('progress-bar').style.width = `${progressPercent}%`;

    container.innerHTML = `
        <div class="quiz-card">
            <div class="question-header">
                <span class="question-number">QUESTÃO ${currentQuestionIndex + 1} / ${targetQuestions}</span>
                <h1 class="term-title">${item.term}</h1>
            </div>
            <div class="options-grid">
                ${item.shuffledOptions.map((opt, i) => {
                    return `<button class="option-btn" onclick="handleOptionClick(${i}, this)">${opt}</button>`;
                }).join('')}
            </div>
        </div>
    `;
}

function handleOptionClick(optionIndex, btnElement) {
    btnElement.classList.add('clicked');
    
    // Salva a string da resposta que o usuário escolheu
    const item = quizQuestions[currentQuestionIndex];
    userAnswers[currentQuestionIndex] = item.shuffledOptions[optionIndex];
    
    setTimeout(() => {
        if (currentQuestionIndex < targetQuestions - 1) {
            currentQuestionIndex++;
            renderQuestion();
        } else {
            finishQuiz();
        }
    }, 200); 
}

function finishQuiz() {
    document.getElementById('progress-bar').style.width = '100%';
    let score = 0;
    const detailsContainer = document.getElementById('detailed-results');
    detailsContainer.innerHTML = '<h3>Relatório de Erros:</h3>';

    let hasErrors = false;
    
    quizQuestions.forEach((item, index) => {
        const userSelectedText = userAnswers[index];
        const correctAnswer = item.def;

        if (userSelectedText === correctAnswer) {
            score++;
        } else {
            hasErrors = true;
            const userAnswerLabel = userSelectedText ? userSelectedText : "Não respondida";
            
            detailsContainer.innerHTML += `
                <div class="result-item">
                    <strong>${item.term}</strong><br>
                    <span class="wrong-txt">❌ Sua: ${userAnswerLabel}</span>
                    <span class="correct-txt">✅ Correta: ${correctAnswer}</span>
                </div>
            `;
        }
    });

    if(!hasErrors) detailsContainer.innerHTML += "<p style='color:var(--accent); margin-top:10px;'>Nenhum erro! Você está pronto para o exame CCSA.</p>";

    document.getElementById('score-number').innerText = score;
    document.getElementById('score-total-display').innerText = `/ ${targetQuestions}`;
    
    const percentage = (score / targetQuestions) * 100;
    const feedbackMsg = document.getElementById('feedback-msg');

    if (percentage >= 80) {
        feedbackMsg.innerHTML = "Excelente desempenho!<br>Pronto para a certificação.";
        feedbackMsg.style.color = "var(--accent)"; 
    } else if (percentage >= 60) {
        feedbackMsg.innerText = "Bom, mas estude mais os Labs do Gaia OS.";
        feedbackMsg.style.color = "#e6edf3";
    } else {
        feedbackMsg.innerText = "Resultado insuficiente para passar no exame.";
        feedbackMsg.style.color = "var(--wrong)";
    }
    
    document.getElementById('result-modal').classList.remove('hidden');
}