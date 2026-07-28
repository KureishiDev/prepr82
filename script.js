// --- SISTEMA DE FUSÃO DOS BANCOS DE DADOS ---
const dataPart0 = typeof fullData !== 'undefined' ? fullData : [];
const dataPart1 = typeof fullData1 !== 'undefined' ? fullData1 : [];
const dataPart2 = typeof fullData2 !== 'undefined' ? fullData2 : []; 

// Junta todas as perguntas em um único "Super Array"
const allQuestions = [...dataPart0, ...dataPart1, ...dataPart2];
// --------------------------------------------

// =============================================
// SISTEMA DE REPETIÇÃO ESPAÇADA (Spaced Repetition)
// Salva no localStorage o histórico de acertos/erros por questão.
// Questões erradas aparecem com MAIS frequência.
// Questões dominadas aparecem com MENOS frequência.
// =============================================

const STORAGE_KEY = 'ccsa_prep_question_history';

/**
 * Gera um ID único e determinístico para cada questão
 * baseado no texto do enunciado (term).
 */
function getQuestionId(question) {
    let hash = 0;
    const str = question.term;
    for (let i = 0; i < str.length; i++) {
        const char = str.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash |= 0; // Converte para inteiro de 32 bits
    }
    return 'q_' + Math.abs(hash).toString(36);
}

/**
 * Carrega o histórico completo do localStorage.
 * Formato: { "q_abc123": { correct: 3, wrong: 1, lastSeen: timestamp }, ... }
 */
function loadHistory() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : {};
    } catch (e) {
        console.warn("Erro ao carregar histórico, resetando:", e);
        return {};
    }
}

/**
 * Salva o histórico atualizado no localStorage.
 */
function saveHistory(history) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    } catch (e) {
        console.warn("Erro ao salvar histórico:", e);
    }
}

/**
 * Registra o resultado de uma questão (acerto ou erro).
 */
function recordAnswer(question, wasCorrect) {
    const history = loadHistory();
    const id = getQuestionId(question);
    
    if (!history[id]) {
        history[id] = { correct: 0, wrong: 0, lastSeen: 0 };
    }
    
    if (wasCorrect) {
        history[id].correct++;
    } else {
        history[id].wrong++;
    }
    history[id].lastSeen = Date.now();
    
    saveHistory(history);
}

/**
 * Calcula o peso (prioridade) de seleção de cada questão.
 * 
 * Lógica:
 *   - Questão NUNCA VISTA      → peso 5  (prioridade média-alta, explorar conteúdo novo)
 *   - Questão com MUITOS ERROS → peso 8-15 (prioridade máxima, precisa reforçar)
 *   - Questão DOMINADA (≥3 acertos consecutivos sem erros recentes) → peso 1 (raramente aparece)
 *   - Questão com MIX de acertos/erros → peso proporcional aos erros
 */
function getQuestionWeight(question, history) {
    const id = getQuestionId(question);
    const record = history[id];
    
    // Nunca vista → peso médio-alto para garantir que novas questões apareçam
    if (!record) {
        return 5;
    }
    
    const { correct, wrong, lastSeen } = record;
    const total = correct + wrong;
    
    // Quanto tempo faz desde a última vez que viu (em horas)
    const hoursSinceLastSeen = (Date.now() - lastSeen) / (1000 * 60 * 60);
    
    // Taxa de erro (0 a 1)
    const errorRate = total > 0 ? wrong / total : 0;
    
    // Questão DOMINADA: acertou ≥3 vezes E taxa de erro < 20%
    if (correct >= 3 && errorRate < 0.2) {
        // Quanto mais tempo sem ver, levemente mais provável de aparecer
        // Mas ainda com peso muito baixo
        const timeBonus = Math.min(hoursSinceLastSeen / 48, 1); // max +1 após 48h
        return 0.5 + timeBonus;
    }
    
    // Questão com MUITOS ERROS: prioridade máxima
    if (wrong >= 2 && errorRate >= 0.5) {
        // Base 8 + bônus por quantidade de erros (até 15)
        return Math.min(8 + (wrong * 1.5), 15);
    }
    
    // Questão FRACA: errou pelo menos 1 vez e taxa de erro ≥ 30%
    if (wrong >= 1 && errorRate >= 0.3) {
        return 6 + (wrong * 0.5);
    }
    
    // Questão em APRENDIZADO: poucos acertos, sem muitos erros
    if (correct < 3) {
        // Ainda precisa praticar mais
        const decayBonus = Math.min(hoursSinceLastSeen / 24, 2);
        return 3 + decayBonus;
    }
    
    // Questão razoavelmente conhecida mas não dominada
    const decayBonus = Math.min(hoursSinceLastSeen / 24, 2);
    return 2 + decayBonus;
}

/**
 * Seleciona questões usando seleção ponderada (weighted random).
 * Questões com peso maior têm mais chance de serem escolhidas.
 */
function selectWeightedQuestions(questions, count, history) {
    const weighted = questions.map(q => ({
        question: q,
        weight: getQuestionWeight(q, history)
    }));
    
    const selected = [];
    const usedIndices = new Set();
    
    const targetCount = Math.min(count, questions.length);
    
    for (let i = 0; i < targetCount; i++) {
        // Calcula peso total das questões ainda disponíveis
        let totalWeight = 0;
        for (let j = 0; j < weighted.length; j++) {
            if (!usedIndices.has(j)) {
                totalWeight += weighted[j].weight;
            }
        }
        
        // Sorteia um número aleatório no range do peso total
        let random = Math.random() * totalWeight;
        
        // Encontra a questão correspondente
        for (let j = 0; j < weighted.length; j++) {
            if (usedIndices.has(j)) continue;
            
            random -= weighted[j].weight;
            if (random <= 0) {
                selected.push(weighted[j].question);
                usedIndices.add(j);
                break;
            }
        }
    }
    
    // Embaralha a ordem final para não ter padrão previsível
    for (let i = selected.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [selected[i], selected[j]] = [selected[j], selected[i]];
    }
    
    return selected;
}

/**
 * Retorna estatísticas do progresso geral para exibir na tela.
 */
function getProgressStats() {
    const history = loadHistory();
    const totalQuestions = allQuestions.length;
    
    let mastered = 0;  // Dominadas (≥3 acertos, <20% erro)
    let weak = 0;      // Fracas (≥1 erro, ≥30% taxa de erro)
    let learning = 0;  // Em aprendizado (vistas mas não dominadas)
    let unseen = 0;    // Nunca vistas
    
    allQuestions.forEach(q => {
        const id = getQuestionId(q);
        const record = history[id];
        
        if (!record) {
            unseen++;
            return;
        }
        
        const total = record.correct + record.wrong;
        const errorRate = total > 0 ? record.wrong / total : 0;
        
        if (record.correct >= 3 && errorRate < 0.2) {
            mastered++;
        } else if (record.wrong >= 1 && errorRate >= 0.3) {
            weak++;
        } else {
            learning++;
        }
    });
    
    return { totalQuestions, mastered, weak, learning, unseen };
}

// =============================================
// VARIÁVEIS GLOBAIS DO QUIZ
// =============================================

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
    
    // Exibe as estatísticas de progresso no lobby
    renderProgressStats();
});

/**
 * Renderiza o badge de estatísticas no lobby.
 */
function renderProgressStats() {
    const stats = getProgressStats();
    const lobby = document.getElementById('quiz-lobby');
    
    // Remove stats anterior se existir
    const existing = document.getElementById('progress-stats');
    if (existing) existing.remove();
    
    const statsDiv = document.createElement('div');
    statsDiv.id = 'progress-stats';
    statsDiv.innerHTML = `
        <div class="stats-container">
            <h3 class="stats-title">📊 Seu Progresso</h3>
            <div class="stats-grid">
                <div class="stat-item stat-mastered">
                    <span class="stat-number">${stats.mastered}</span>
                    <span class="stat-label">Dominadas ✅</span>
                </div>
                <div class="stat-item stat-learning">
                    <span class="stat-number">${stats.learning}</span>
                    <span class="stat-label">Aprendendo 📖</span>
                </div>
                <div class="stat-item stat-weak">
                    <span class="stat-number">${stats.weak}</span>
                    <span class="stat-label">Precisam Reforço ⚠️</span>
                </div>
                <div class="stat-item stat-unseen">
                    <span class="stat-number">${stats.unseen}</span>
                    <span class="stat-label">Novas 🆕</span>
                </div>
            </div>
            <div class="stats-bar-container">
                <div class="stats-bar">
                    <div class="stats-bar-fill stats-bar-mastered" style="width: ${(stats.mastered / stats.totalQuestions) * 100}%"></div>
                    <div class="stats-bar-fill stats-bar-learning" style="width: ${(stats.learning / stats.totalQuestions) * 100}%"></div>
                    <div class="stats-bar-fill stats-bar-weak" style="width: ${(stats.weak / stats.totalQuestions) * 100}%"></div>
                </div>
                <span class="stats-bar-label">${stats.totalQuestions} questões no banco</span>
            </div>
            <button onclick="resetProgress()" class="btn-reset" title="Apagar todo o histórico de progresso">🗑️ Resetar Progresso</button>
        </div>
    `;
    
    // Insere dentro do lobby-card, antes dos botões
    const lobbyCard = lobby.querySelector('.lobby-card');
    if (lobbyCard) {
        const modeSelect = lobbyCard.querySelector('.mode-select');
        lobbyCard.insertBefore(statsDiv, modeSelect);
    }
}

/**
 * Reseta todo o progresso salvo no localStorage.
 */
window.resetProgress = function() {
    if (confirm('Tem certeza que deseja apagar todo o seu progresso? Isso não pode ser desfeito.')) {
        localStorage.removeItem(STORAGE_KEY);
        renderProgressStats();
    }
}

// =============================================
// LÓGICA PRINCIPAL DO QUIZ
// =============================================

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
    // Carrega o histórico e seleciona questões com peso inteligente
    const history = loadHistory();
    quizQuestions = selectWeightedQuestions(allQuestions, targetQuestions, history);
    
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
    const wasCorrect = selectedAnswer === correctAnswer;
    
    // 4. REGISTRA no sistema de repetição espaçada
    recordAnswer(item, wasCorrect);

    if (wasCorrect) {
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

    // 5. Mostra o feedback e o botão de avançar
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
