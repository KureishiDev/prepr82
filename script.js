// --- SISTEMA DE DADOS ---
const dataPart1 = typeof fullData1 !== 'undefined' ? fullData1 : [];

// Usa apenas o banco de dados unificado limpo (data1.js)
let allQuestions = [...dataPart1];

let currentVendor = null;
const vendorDBs = {
    checkpoint: {
        data: typeof fullData1 !== 'undefined' ? fullData1 : [],
        name: 'CCSA R82',
        theme: 'theme-checkpoint'
    },
    illumio: {
        data: typeof dataIllumio !== 'undefined' ? dataIllumio : [],
        name: 'Illumio Core',
        theme: 'theme-illumio'
    },
    juniper: {
        data: typeof dataJuniper !== 'undefined' ? dataJuniper : [],
        name: 'Juniper Networks',
        theme: 'theme-juniper'
    }
};

function selectVendor(vendorId) {
    currentVendor = vendorId;
    const vendorInfo = vendorDBs[vendorId];
    
    // Switch Theme
    document.body.className = vendorInfo.theme;
    
    // Switch Logos
    document.querySelectorAll('.logo-img').forEach(el => el.style.display = 'none');
    const vendorLogo = document.querySelector('.logo-' + vendorId);
    if(vendorLogo) vendorLogo.style.display = 'inline-block';
    
    // Set Questions Array (dynamic load to ensure data is loaded)
    if (vendorId === 'checkpoint') {
        allQuestions = typeof fullData1 !== 'undefined' ? fullData1 : [];
    } else if (vendorId === 'illumio') {
        allQuestions = typeof dataIllumio !== 'undefined' ? dataIllumio : [];
    } else if (vendorId === 'juniper') {
        allQuestions = typeof dataJuniper !== 'undefined' ? dataJuniper : [];
    } else {
        allQuestions = vendorInfo.data;
    }
    console.log("Loaded questions for", vendorId, ":", allQuestions.length);
    
    // Update UI Titles
    document.getElementById('vendor-title').innerHTML = `Simulador <span style="color: var(--accent);">${vendorInfo.name}</span> <div style="font-size: 0.95rem; color: var(--text-secondary); font-weight: 400; margin-top: 5px;">${allQuestions.length} Questões no Banco</div>`;
    
    // Hide Vendor map, show Lobby
    document.getElementById('vendor-screen').classList.add('hidden');
    document.getElementById('quiz-lobby').classList.remove('hidden');
    
    // Refresh stats based on current vendor questions
    if(supabaseClient && window.currentUserProgress) {
        renderProgressStats();
    }
}

function showVendorScreen() {
    currentVendor = null;
    
    // Switch Theme back to default (neutral)
    document.body.className = '';
    
    // Switch Logos
    document.querySelectorAll('.logo-img').forEach(el => el.style.display = 'none');
    const multi = document.querySelector('.logo-multivendor');
    if(multi) multi.style.display = 'inline-block';
    
    // Stop any running timer
    if (timerInterval) clearInterval(timerInterval);
    
    // Hide UI
    document.getElementById('quiz-lobby').classList.add('hidden');
    document.getElementById('game-ui').classList.add('hidden');
    document.getElementById('result-modal').classList.add('hidden');
    
    // Show Dashboard
    document.getElementById('vendor-screen').classList.remove('hidden');
    renderChart();
}
// --------------------------------------------

// =============================================
// SISTEMA DE REPETIÇÃO ESPAÇADA (Spaced Repetition)
// Salva no localStorage o histórico de acertos/erros por questão.
// Questões erradas aparecem com MAIS frequência.
// Questões dominadas aparecem com MENOS frequência.
// =============================================

const STORAGE_KEY = 'ccsa_prep_question_history';

// =============================================
// SUPABASE & CLOUD SYNC
// =============================================
const SUPABASE_URL = 'https://vehqselmvrzycgepiard.supabase.co';
const SUPABASE_KEY = 'sb_publishable_S9JtKgh3FZUqg5qQuRcVhA_irHx19x0';
const supabaseClient = window.supabase ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY) : null;
let currentUser = null;

// Verifica sessão ativa ao carregar
document.addEventListener('DOMContentLoaded', async () => {
    if (supabaseClient) {
        const { data: { session } } = await supabaseClient.auth.getSession();
        if (session) {
            currentUser = session.user;
            await syncHistoryFromCloud();
        }
    }
    updateAuthUI(); // Garante que a UI seja atualizada logado ou não
});

// Alterna as abas no Auth Screen
window.switchAuthTab = function(tab) {
    const formLogin = document.getElementById('form-login');
    const formRegister = document.getElementById('form-register');
    const tabLogin = document.getElementById('tab-login');
    const tabRegister = document.getElementById('tab-register');
    const msg = document.getElementById('auth-msg');
    
    msg.innerText = "";

    if (tab === 'login') {
        formLogin.classList.remove('hidden');
        formRegister.classList.add('hidden');
        tabLogin.classList.add('active');
        tabRegister.classList.remove('active');
    } else {
        formLogin.classList.add('hidden');
        formRegister.classList.remove('hidden');
        tabLogin.classList.remove('active');
        tabRegister.classList.add('active');
    }
}

function translateAuthError(errMsg) {
    if (!errMsg) return 'Erro desconhecido.';
    const msg = errMsg.toLowerCase();
    if (msg.includes('invalid login credentials')) return 'E-mail ou senha incorretos.';
    if (msg.includes('user already registered')) return 'Este e-mail já está cadastrado.';
    if (msg.includes('password should be at least')) return 'A senha deve ter no mínimo 6 caracteres.';
    if (msg.includes('rate limit')) return 'Muitas tentativas. Aguarde alguns instantes antes de tentar novamente.';
    if (msg.includes('invalid email')) return 'Formato de e-mail inválido.';
    return 'Erro: ' + errMsg;
}

async function handleLogin() {
    if (!supabaseClient) return;
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    const msg = document.getElementById('auth-msg');
    
    if (!email || !password) {
        msg.innerText = "Preencha e-mail e senha.";
        return;
    }
    msg.innerText = "Conectando...";
    
    const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password });
    
    if (error) {
        msg.innerText = translateAuthError(error.message);
        return;
    }
    
    currentUser = data.user;
    msg.innerText = "";
    updateAuthUI();
    await syncHistoryFromCloud();
}

async function handleRegister() {
    if (!supabaseClient) return;
    const name = document.getElementById('reg-name') ? document.getElementById('reg-name').value : '';
    const email = document.getElementById('reg-email').value;
    const password = document.getElementById('reg-password').value;
    const confirm = document.getElementById('reg-confirm').value;
    const msg = document.getElementById('auth-msg');
    
    // Validações Frontend
    if (!name || !email || !password) {
        msg.innerText = "Preencha nome, e-mail e senha.";
        return;
    }
    
    // Regras de Senha Forte
    const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+{}[\]:;<>,.?~\\/-]).{8,}$/;
    if (!passwordRegex.test(password)) {
        msg.innerText = "A senha deve ter no mínimo 8 caracteres, contendo 1 letra maiúscula, 1 número e 1 caractere especial.";
        return;
    }
    
    if (password !== confirm) {
        msg.innerText = "As senhas não conferem.";
        return;
    }
    
    msg.innerText = "Criando conta...";
    
    const { data, error } = await supabaseClient.auth.signUp({
        email,
        password,
        options: {
            data: { full_name: name }
        }
    });

    if (error) {
        msg.innerText = translateAuthError(error.message);
        return;
    }
    
    // Supabase retorna session = null se a confirmação de e-mail for obrigatória
    if (!data.session) {
        msg.innerText = "Sucesso! Verifique seu e-mail para confirmar a conta (ou desative a confirmação de e-mail no painel do Supabase).";
        return;
    }
    
    currentUser = data.user;
    msg.innerText = "";
    updateAuthUI();
    await syncHistoryFromCloud();
}

async function handleLogout() {
    if (!supabaseClient) return;
    await supabaseClient.auth.signOut();
    currentUser = null;
    updateAuthUI();
}

function updateAuthUI() {
    const authScreen = document.getElementById('auth-screen');
    const quizLobby = document.getElementById('quiz-lobby');
    const vendorScreen = document.getElementById('vendor-screen');

    if (currentUser) {
        // Logado: Esconde tela de Auth, mostra Vendor map
        if(authScreen) authScreen.classList.add('hidden');
        if(quizLobby) quizLobby.classList.add('hidden');
        if(vendorScreen) vendorScreen.classList.remove('hidden');
        
        const displayName = currentUser.user_metadata?.full_name || currentUser.email?.split('@')[0] || 'Usuário';
        
        const display = document.getElementById('user-display');
        const displayVendor = document.getElementById('user-display-vendor');
        if (display) display.innerText = displayName;
        if (displayVendor) displayVendor.innerText = displayName;
        
        const welcome = document.getElementById('welcome-msg');
        if (welcome) welcome.innerText = "Bem-vindo de volta, " + displayName + "!";
        
        if (typeof renderChart === 'function') renderChart();
    } else {
        // Deslogado: Mostra Auth, Esconde Lobby e Vendor map
        if(authScreen) authScreen.classList.remove('hidden');
        if(quizLobby) quizLobby.classList.add('hidden');
        if(vendorScreen) vendorScreen.classList.add('hidden');
    }
}

async function syncHistoryFromCloud() {
    if (!currentUser || !supabaseClient) return;
    try {
        const { data, error } = await supabaseClient
            .from('user_progress')
            .select('history_json')
            .eq('user_id', currentUser.id)
            .single();
            
        if (data && data.history_json) {
            // Mescla nuvem com local (nuvem vence)
            const localHistory = loadHistory(true);
            const merged = { ...localHistory, ...data.history_json };
            localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
            if (window.renderProgressStats) window.renderProgressStats();
        }
    } catch (e) {
        console.log("Nenhum histórico remoto encontrado ou erro de conexão.");
    }
}

async function syncHistoryToCloud(history) {
    if (!currentUser || !supabaseClient) return;
    try {
        await supabaseClient
            .from('user_progress')
            .upsert({ 
                user_id: currentUser.id, 
                history_json: history,
                updated_at: new Date().toISOString()
            });
    } catch (e) {
        console.error("Erro ao sincronizar na nuvem:", e);
    }
}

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
function loadHistory(skipCloudSync = false) {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : {};
    } catch (e) {
        console.warn("Erro ao carregar histórico local:", e);
        return {};
    }
}

/**
 * Salva o histórico atualizado no localStorage.
 */
function saveHistory(history) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
        // Sincroniza em background se logado
        syncHistoryToCloud(history);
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
let isTranslated = true; // Global toggle state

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
            <h3 class="stats-title">Seu Progresso</h3>
            <div class="stats-grid">
                <div class="stat-item stat-mastered">
                    <span class="stat-number">${stats.mastered}</span>
                    <span class="stat-label">Dominadas</span>
                </div>
                <div class="stat-item stat-learning">
                    <span class="stat-number">${stats.learning}</span>
                    <span class="stat-label">Aprendendo</span>
                </div>
                <div class="stat-item stat-weak">
                    <span class="stat-number">${stats.weak}</span>
                    <span class="stat-label">Precisam Reforço</span>
                </div>
                <div class="stat-item stat-unseen">
                    <span class="stat-number">${stats.unseen}</span>
                    <span class="stat-label">Novas</span>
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
            <button onclick="resetProgress()" class="btn-reset" title="Apagar todo o histórico de progresso">Resetar Progresso</button>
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
    
    if (targetQuestions === 0) {
        alert("Erro fatal: O banco de questões para este fabricante está vazio.");
        return;
    }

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
            alert("Tempo esgotado! O exame será finalizado agora.");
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

    // Se a questão não tiver term_pt (ex: fallback das nativas antigas), desativamos o botão visualmente.
    const hasTranslation = !!item.term_pt && item.term_pt !== item.term;
    const btnTranslationState = isTranslated && hasTranslation ? 'active' : '';
    const qText = isTranslated && item.term_pt ? item.term_pt : item.term;

    // Monta o Card da questão
    container.innerHTML = `
        <div class="quiz-card">
            <div class="question-header" style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 20px;">
                <span class="question-number">QUESTÃO ${currentQuestionIndex + 1} / ${targetQuestions}</span>
                ${hasTranslation ? `
                <button onclick="toggleTranslation()" class="btn-translate ${btnTranslationState}" title="Traduzir para Português/Inglês">
                    Traduzir
                </button>
                ` : ''}
            </div>
            <h1 class="term-title" id="question-text">${qText}</h1>
            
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

window.toggleTranslation = function() {
    isTranslated = !isTranslated;
    const item = quizQuestions[currentQuestionIndex];
    
    // Toggle Button Style
    const btn = document.querySelector('.btn-translate');
    if (btn) {
        if (isTranslated) btn.classList.add('active');
        else btn.classList.remove('active');
    }
    
    // Toggle Question Text
    const qText = document.getElementById('question-text');
    if (qText && item.term_pt) {
        qText.innerText = isTranslated ? item.term_pt : item.term;
    }
    
    // Toggle Explanation Text
    const explText = document.getElementById('explanation-text-content');
    if (explText && item.explanation_pt) {
        explText.innerHTML = isTranslated ? item.explanation_pt : item.explanation;
    }
};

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
        feedbackArea.innerHTML = `<p style="color: #00b32d; font-weight: bold; font-size: 1.1rem;">Resposta Correta</p>`;
        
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
        const currentExpl = isTranslated && item.explanation_pt ? item.explanation_pt : item.explanation;
        const explanationText = item.explanation ? currentExpl : `A resposta correta é: <strong>${correctAnswer}</strong>`;
        
        feedbackArea.innerHTML = `
            <p style="color: var(--wrong); font-weight: bold; font-size: 1.1rem;">Resposta Incorreta</p>
            <div style="background: var(--bg-color); border: 1px solid var(--border); padding: 15px; border-radius: 5px; margin-top: 10px; color: var(--text-primary); font-size: 0.95rem; line-height: 1.5;">
                <div id="explanation-text-content">${explanationText}</div>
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

// =============================================
// DASHBOARD CHART
// =============================================
let progressChartInstance = null;

function renderChart() {
    const canvas = document.getElementById('progressChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    let sessions = [];
    try {
        sessions = JSON.parse(localStorage.getItem('simulado_sessions') || '[]');
    } catch (e) {
        console.warn("Erro ao ler simulado_sessions do localStorage", e);
    }
    
    if (sessions.length === 0) {
        // If no data, show a placeholder
        sessions.push({ date: new Date().toLocaleDateString(), score: 0, vendor: 'Nenhum' });
    }
    
    // Take only last 10 sessions for the chart
    const recent = sessions.slice(-10);
    const labels = recent.map(s => s.date + (s.vendor !== 'Nenhum' ? ' ('+s.vendor.substring(0,3)+')' : ''));
    const data = recent.map(s => s.score);
    
    if (progressChartInstance) {
        progressChartInstance.destroy();
    }
    
    // Try to get CSS variable for accent color, default to a nice blue if not set
    const style = getComputedStyle(document.body);
    const accent = style.getPropertyValue('--accent').trim() || '#3B82F6';
    
    progressChartInstance = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Desempenho (%)',
                data: data,
                borderColor: accent,
                backgroundColor: accent + '33', // 20% opacity
                borderWidth: 3,
                pointBackgroundColor: accent,
                pointBorderColor: '#fff',
                pointHoverBackgroundColor: '#fff',
                pointHoverBorderColor: accent,
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: 'rgba(0,0,0,0.8)',
                    titleFont: { size: 13, family: 'Inter' },
                    bodyFont: { size: 14, family: 'Inter', weight: 'bold' },
                    padding: 10,
                    displayColors: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    grid: { color: 'rgba(255, 255, 255, 0.05)' },
                    ticks: { color: 'rgba(255, 255, 255, 0.5)' }
                },
                x: {
                    grid: { display: false },
                    ticks: { color: 'rgba(255, 255, 255, 0.5)', maxRotation: 45, minRotation: 45 }
                }
            }
        }
    });
}

function saveSessionRecord(score, total, vendorName) {
    let sessions = [];
    try {
        sessions = JSON.parse(localStorage.getItem('simulado_sessions') || '[]');
    } catch (e) {
        console.warn("Erro ao ler simulado_sessions", e);
    }
    const percentage = Math.round((score / total) * 100);
    const record = {
        date: new Date().toLocaleDateString(),
        score: percentage,
        totalQuestions: total,
        vendor: vendorName
    };
    sessions.push(record);
    localStorage.setItem('simulado_sessions', JSON.stringify(sessions));
    // We can also sync this to Supabase later if we create a table for it.
}
