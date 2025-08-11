const questions = [
    {
        question: "Segundo a ONU, qual setor é o maior responsável pelas emissões globais de CO₂?",
        options: [
            { text: "Transporte (carros, aviões, navios)", correct: false, fact: "Quase! O transporte é responsável por 24%, mas não é o maior." },
            { text: "Energia (usinas de carvão, gás)", correct: true, fact: "Correto! A geração de energia responde por 35% das emissões (Fonte: IPCC, 2023)." },
            { text: "Agricultura (gado, desmatamento)", correct: false, fact: "Importante! Contribui com 25%, mas não é o maior." }
        ],
        impact: 20
    },
    {
        question: "Quantos litros de água são necessários para produzir 1kg de carne bovina?",
        options: [
            { text: "1.000 litros", correct: false, fact: "Muito abaixo! A pecuária é extremamente intensiva em água." },
            { text: "15.000 litros", correct: true, fact: "Exato! Equivale a 100 banhos de 15 minutos (Fonte: Water Footprint Network)." },
            { text: "50.000 litros", correct: false, fact: "Superestimado, mas próximo da realidade de alguns sistemas." }
        ],
        impact: 30
    },
    {
        question: "Qual destes materiais leva MAIS tempo para se decompor no oceano?",
        options: [
            { text: "Garrafa PET (plástico)", correct: false, fact: "Leva 450 anos, mas há piores!" },
            { text: "Fralda descartável", correct: false, fact: "Até 500 anos, mas ainda não é o maior vilão." },
            { text: "Linha de pesca (nylon)", correct: true, fact: "Pode levar 600 anos! Mata 100.000 animais marinhos/ano (Fonte: WWF)." }
        ],
        impact: 25
    },
    {
        question: "Qual prática reduz mais o desperdício de alimentos?",
        options: [
            { text: "Comprar apenas o necessário (planejamento)", correct: true, fact: "Correto! 30% dos alimentos são desperdiçados globalmente (FAO, 2021)." },
            { text: "Congelar sobras", correct: false, fact: "Ajuda, mas não resolve o problema na fonte." },
            { text: "Doar para bancos de alimentos", correct: false, fact: "Nobre, mas não evita o desperdício inicial." }
        ],
        impact: 25
    },
    {
        question: "Qual energia renovável tem o menor impacto ambiental?",
        options: [
            { text: "Energia eólica (ventos)", correct: false, fact: "Baixo impacto, mas afeta aves migratórias." },
            { text: "Energia solar (painéis fotovoltaicos)", correct: true, fact: "Melhor opção! Baixa pegada de CO₂ e sem poluição (Fonte: IEA)." },
            { text: "Hidrelétrica (represas)", correct: false, fact: "Causa deslocamento de comunidades e ecossistemas." }
        ],
        impact: 30
    }
];

// Variáveis de estado
let currentQuestion = 0;
let score = 0;
let totalImpact = 0;

// Elementos DOM
const questionText = document.getElementById('question-text');
const optionsBox = document.getElementById('options-box');
const resultText = document.getElementById('result-text');
const impactFill = document.getElementById('impact-fill');
const restartBtn = document.getElementById('restart-btn');
const shareBtn = document.getElementById('share-btn');

// Iniciar quiz
function startQuiz() {
    currentQuestion = 0;
    score = 0;
    totalImpact = 0;
    showQuestion();
}

// Mostrar pergunta atual
function showQuestion() {
    if (currentQuestion >= questions.length) {
        showResult();
        return;
    }

    const question = questions[currentQuestion];
    questionText.textContent = question.question;
    optionsBox.innerHTML = '';

    question.options.forEach(option => {
        const button = document.createElement('button');
        button.textContent = option.text;
        button.classList.add('option-btn');
        button.addEventListener('click', () => selectOption(option));
        optionsBox.appendChild(button);
    });
}

// Selecionar opção
function selectOption(option) {
    if (option.correct) {
        score++;
        totalImpact += questions[currentQuestion].impact;
    }

    currentQuestion++;
    showQuestion();
}

// Mostrar resultado final
function showResult() {
    questionText.textContent = "Seu Resultado:";
    optionsBox.style.display = 'none';

    const percentage = Math.round((score / questions.length) * 100);
    const impactPercentage = Math.round((totalImpact / 130) * 100); // 130 = impacto máximo possível (20+30+25+25+30)

    resultText.innerHTML = `
        <h3>Você acertou ${score} de ${questions.length} perguntas!</h3>
        <p>${getFeedback(percentage)}</p>
        <p class="fact">Seu impacto sustentável: ${impactPercentage}%</p>
    `;

    impactFill.style.width = `${impactPercentage}%`;
    document.querySelector('.result-box').style.display = 'block';
}

// Feedback personalizado
function getFeedback(percentage) {
    if (percentage >= 80) return "🌟 Excelente! Você está muito bem informado sobre sustentabilidade.";
    else if (percentage >= 50) return "👍 Bom trabalho! Continue aprendendo para melhorar suas escolhas.";
    else return "💡 Você pode fazer melhor! Acesse www.wwf.org.br para aprender mais.";
}

// Reiniciar quiz
restartBtn.addEventListener('click', () => {
    document.querySelector('.result-box').style.display = 'none';
    optionsBox.style.display = 'flex';
    currentQuestion = 0;
    score = 0;
    showQuestion();
});

// Compartilhar resultado
shareBtn.addEventListener('click', () => {
    const shareText = `Eu fiz ${score} pontos no Quiz de Sustentabilidade! Teste seu conhecimento: [LINK_DO_QUIZ]`;
    shareBtn.href = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}`;
});

// Iniciar
startQuiz();