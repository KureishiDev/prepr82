// --- SISTEMA DE FUSÃO DOS BANCOS DE DADOS ---
const dataPart0 = typeof fullData !== 'undefined' ? fullData : [];
const dataPart1 = typeof fullData1 !== 'undefined' ? fullData1 : [];
const dataPart2 = typeof fullData2 !== 'undefined' ? fullData2 : []; 

// Junta todas as perguntas em um único "Super Array"
const allQuestions = [...dataPart0, ...dataPart1, ...dataPart2];
// --------------------------------------------

let targetQuestions = 100;
let quizQuestions = [];
let userAnswers = {}; 
let currentQuestionIndex = 0;

// Variáveis para o HUD (Heads-Up Display)
let liveScore = 0;
let timerInterval;
let timeLeft = 90 * 60; // 90 minutos em segundos

document.addEventListener('DOMContentLoaded', () => {
    if (allQuestions.length === 0) {
        alert("Erro fatal: Nenhum arquivo de dados foi carregado ou todos estão vazios. Verifique as tags <script> no seu index.html.");
        return;
    }
});

// Inicia o simulador a partir da tela de Lobby
window.initQuiz = function(amount) {
    // Garante que o usuário não peça mais questões do que o banco possui
    targetQuestions = amount > allQuestions.length ? allQuestions.length : amount; 
    
    const lobby = document.getElementById('quiz-lobby');
    const game = document.getElementById('game-ui');
    
    if (lobby && game) {
        lobby.classList.add('hidden');
        game.classList.remove('hidden');
        startQuiz();
    }
}

function startQuiz() {
    // Mistura (shuffle) todo o banco de questões
    const shuffledData = [...allQuestions].sort(() => 0.5 - Math.random());
    quizQuestions = shuffledData.slice(0, targetQuestions);
    
    // Mistura as alternativas de cada questão selecionada
    quizQuestions.forEach(item => {
        if(item.options) {
            item.shuffledOptions = [...item.options].sort(() => 0.5 - Math.random());
        } else {
            console.error("Erro: Falta a array 'options' na questão:", item.term);
        }
    });

    currentQuestionIndex = 0;
    userAnswers = {}; 
    
    // Zera o HUD e inicia o timer de 90 minutos
    liveScore = 0;
    document.getElementById('live-score').innerText = liveScore;
    startTimer(90 * 60); 

    renderQuestion(); 
}

// LOGICA DO CRONÔMETRO
function startTimer(seconds) {
    clearInterval(timerInterval); // Limpa qualquer timer antigo rodando
    timeLeft = seconds;
    updateTimerDisplay();

    timerInterval = setInterval(() => {
        timeLeft--;
        updateTimerDisplay();

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            alert("⏰ Tempo esgotado! O exame será finalizado agora.");
            finishQuiz();
        }
    }, 1000); // 1000 milisegundos = 1 segundo
}

function updateTimerDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    const display = document.getElementById('time-left');
    
    // Formata para ter sempre dois dígitos (ex: 09:05)
    display.innerText = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    
    // Se faltar menos de 5 minutos (300 segundos), fica vermelho piscante
    if (timeLeft < 300) {
        display.classList.add('danger');
    } else {
        display.classList.remove('danger');
    }
}

function renderQuestion() {
    const container = document.getElementById('quiz-container');
    const item = quizQuestions[currentQuestionIndex];
    
    // Calcula a barra de progresso
    const progressPercent = ((currentQuestionIndex) / targetQuestions) * 100;
    document.getElementById('progress-bar').style.width = `${progressPercent}%`;

    // Monta o Card da questão
    container.innerHTML = `
        <div class="quiz-card">
            <div class="question-header">
                <span class="question-number">QUESTÃO ${currentQuestionIndex + 1} / ${targetQuestions}</span>
                <h1 class="term-title">${item.term}</h1>
            </div>
            
            <div class="options-grid" id="options-grid">
                ${item.shuffledOptions.map((opt, i) => {
                    return `<button class="option-btn" onclick="handleOptionClick(${i}, this)">${opt}</button>`;
                }).join('')}
            </div>
            
            <!-- Área onde a explicação vai aparecer após o clique -->
            <div id="feedback-area" class="hidden" style="margin-top: 20px; text-align: left;"></div>
            
            <!-- Botão para avançar -->
            <button id="btn-next" class="btn-restart hidden" style="margin-top: 20px; width: 100%;" onclick="nextQuestion()">Próxima Questão</button>
        </div>
    `;
}

function handleOptionClick(optionIndex, btnElement) {
    const item = quizQuestions[currentQuestionIndex];
    const selectedAnswer = item.shuffledOptions[optionIndex];
    const correctAnswer = item.def;
    
    const grid = document.getElementById('options-grid');
    const buttons = grid.getElementsByClassName('option-btn');

    // 1. Trava todos os botões para o usuário não clicar duas vezes
    for (let btn of buttons) {
        btn.disabled = true;
    }

    // 2. Salva a resposta do usuário
    userAnswers[currentQuestionIndex] = selectedAnswer;
    const feedbackArea = document.getElementById('feedback-area');

    // 3. Avalia se acertou ou errou na hora
    if (selectedAnswer === correctAnswer) {
        // Acertou
        btnElement.classList.add('correct');
        feedbackArea.innerHTML = `<p style="color: #00b32d; font-weight: bold; font-size: 1.1rem;">✅ Resposta Correta!</p>`;
        
        // Sobe o score em tempo real e atualiza o HTML
        liveScore++;
        document.getElementById('live-score').innerText = liveScore;

    } else {
        // Errou
        btnElement.classList.add('wrong');
        
        // Pinta o botão correto de verde para o usuário aprender
        for (let btn of buttons) {
            if (btn.innerText === correctAnswer) {
                btn.classList.add('correct');
            }
        }

        // Puxa a explicação do arquivo data (se existir)
        const explanationText = item.explanation ? item.explanation : `A resposta correta é: <strong>${correctAnswer}</strong>`;
        
        feedbackArea.innerHTML = `
            <p style="color: var(--wrong); font-weight: bold; font-size: 1.1rem;">❌ Resposta Incorreta</p>
            <div style="background: var(--bg-color); border: 1px solid var(--border); padding: 15px; border-radius: 5px; margin-top: 10px; color: var(--text-primary); font-size: 0.95rem; line-height: 1.5;">
                ${explanationText}
            </div>
        `;
    }

    // 4. Mostra o feedback e o botão de avançar
    feedbackArea.classList.remove('hidden');
    document.getElementById('btn-next').classList.remove('hidden');
}

// Chamado pelo botão "Próxima Questão"
function nextQuestion() {
    if (currentQuestionIndex < targetQuestions - 1) {
        currentQuestionIndex++;
        renderQuestion();
    } else {
        finishQuiz();
    }
}

function finishQuiz() {
    clearInterval(timerInterval); // Para o relógio
    document.getElementById('progress-bar').style.width = '100%';
    
    let score = 0;
    const detailsContainer = document.getElementById('detailed-results');
    detailsContainer.innerHTML = '<h3>Relatório de Erros:</h3>';

    let hasErrors = false;
    
    // Avalia o desempenho final
    quizQuestions.forEach((item, index) => {
        const userSelectedText = userAnswers[index];
        const correctAnswer = item.def;

        if (userSelectedText === correctAnswer) {
            score++;
        } else {
            hasErrors = true;
            const userAnswerLabel = userSelectedText ? userSelectedText : "Não respondida";
            
            // Adiciona o erro ao relatório detalhado
            detailsContainer.innerHTML += `
                <div class="result-item">
                    <strong>${item.term}</strong><br>
                    <span class="wrong-txt">❌ Sua: ${userAnswerLabel}</span>
                    <span class="correct-txt">✅ Correta: ${correctAnswer}</span>
                </div>
            `;
        }
    });

    if(!hasErrors) {
        detailsContainer.innerHTML += "<p style='color: #00b32d; margin-top:10px; font-weight:bold;'>Nenhum erro! Você está pronto para o exame CCSA.</p>";
    }

    // Atualiza os números no modal de resultado
    document.getElementById('score-number').innerText = score;
    document.getElementById('score-total-display').innerText = `/ ${targetQuestions}`;
    
    const percentage = (score / targetQuestions) * 100;
    const feedbackMsg = document.getElementById('feedback-msg');

    // Mensagem dinâmica baseada no score
    if (percentage >= 80) {
        feedbackMsg.innerHTML = "Excelente desempenho!<br>Você atingiu a pontuação para a certificação.";
        feedbackMsg.style.color = "#00b32d"; 
    } else if (percentage >= 60) {
        feedbackMsg.innerHTML = "Bom, mas revise os módulos mais fracos no relatório.";
        feedbackMsg.style.color = "var(--text-primary)";
    } else {
        feedbackMsg.innerHTML = "Resultado insuficiente. Continue treinando os simulados!";
        feedbackMsg.style.color = "var(--wrong)";
    }
    
    // Oculta o jogo, oculta o HUD e mostra a tela de resultados
    document.getElementById('quiz-container').classList.add('hidden');
    document.querySelector('.quiz-hud').classList.add('hidden');
    document.getElementById('result-modal').classList.remove('hidden');
}
