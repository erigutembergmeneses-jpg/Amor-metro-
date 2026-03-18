// ===== VARIÁVEIS GLOBAIS =====
let easterEggAtivo = false;
let audioCtx = null;

// ===== ELEMENTOS DO DOM =====
const elementos = {
    // Sliders
    pensamentos: document.getElementById('pensamentos'),
    sintomas: document.getElementById('sintomas'),
    conexao: document.getElementById('conexao'),
    tempo: document.getElementById('tempo'),
    
    // Valores exibidos
    valorP: document.getElementById('valor-p'),
    valorS: document.getElementById('valor-s'),
    valorC: document.getElementById('valor-c'),
    valorT: document.getElementById('valor-t'),
    
    // Botões
    calcularBtn: document.getElementById('calcular-btn'),
    resetarBtn: document.getElementById('resetar-btn'),
    compartilharBtn: document.getElementById('compartilhar-btn'),
    outroLadoBtn: document.getElementById('outro-lado-btn'),
    fecharResultado: document.getElementById('fechar-resultado'),
    
    // Resultado
    resultadoContainer: document.getElementById('resultado-container'),
    iconeResultado: document.getElementById('icone-resultado'),
    exibeP: document.getElementById('exibe-p'),
    exibeS: document.getElementById('exibe-s'),
    exibeC: document.getElementById('exibe-c'),
    exibeT: document.getElementById('exibe-t'),
    exibeResultado: document.getElementById('exibe-resultado'),
    tituloMensagem: document.getElementById('titulo-mensagem'),
    descricaoMensagem: document.getElementById('descricao-mensagem'),
    barraProgresso: document.getElementById('barra-progresso'),
    
    // Frases
    fraseRomantica: document.getElementById('frase-romantica'),
    
    // Easter egg
    easterEgg: document.getElementById('easter-egg')
};

// ===== BANCO DE FRASES ROMÂNTICAS =====
const frasesRomanticas = [
    '"O amor é a poesia dos sentidos" - Honoré de Balzac',
    '"Amar não é olhar um para o outro, é olhar juntos na mesma direção" - Saint-Exupéry',
    '"O amor é composto de uma única alma habitando dois corpos" - Aristóteles',
    '"O amor não se vê com os olhos, mas com o coração" - William Shakespeare',
    '"Amo-te como se ama a rocha, o arco-íris, o crepúsculo" - Pablo Neruda',
    '"O amor é fogo que arde sem se ver" - Camões',
    '"Para amar, basta sentir; para explicar o amor, não basta viver" - Machado de Assis',
    '"O amor é a asa que Deus deu à alma para ela voar até Ele" - Michelangelo',
    '"Amar é encontrar na felicidade de outro a própria felicidade" - Leibniz',
    '"O amor é a coisa mais alegre e mais triste que se pode imaginar" - Vinicius de Moraes'
];

// ===== MENSAGENS POR RESULTADO =====
const mensagensPorResultado = [
    {
        min: 0,
        max: 14.99,
        titulo: "Amizade ou indiferença 💫",
        descricao: "Não há sinais claros de amor romântico. Talvez seja uma amizade valiosa ou alguém que ainda não despertou sentimentos profundos.",
        icone: "🤝",
        cor: "#808080"
    },
    {
        min: 15,
        max: 29.99,
        titulo: "Afeto/atração inicial ✨",
        descricao: "Há uma centelha! Você sente algo especial, mas ainda é cedo para definir como amor. Continue conhecendo melhor essa pessoa.",
        icone: "✨",
        cor: "#87CEEB"
    },
    {
        min: 30,
        max: 49.99,
        titulo: "Forte interesse romântico 💕",
        descricao: "Seus sentimentos são intensos! Há uma forte conexão e atração. O amor está florescendo!",
        icone: "💕",
        cor: "#9370DB"
    },
    {
        min: 50,
        max: Infinity,
        titulo: "APAIXONADO! 💘",
        descricao: "PARABÉNS! Você está completamente apaixonado! A química é inegável e os sentimentos são profundos.",
        icone: "💘",
        cor: "#FF1493"
    }
];

// ===== INICIALIZAÇÃO =====
document.addEventListener('DOMContentLoaded', () => {
    inicializarSliders();
    inicializarEventos();
    atualizarValoresSliders();
    trocarFraseAleatoria();
});

// ===== FUNÇÕES DE INICIALIZAÇÃO =====
function inicializarSliders() {
    const sliders = [elementos.pensamentos, elementos.sintomas, elementos.conexao, elementos.tempo];
    
    sliders.forEach(slider => {
        slider.addEventListener('input', atualizarValoresSliders);
    });
}

function inicializarEventos() {
    // Botões principais
    elementos.calcularBtn.addEventListener('click', calcularAmor);
    elementos.resetarBtn.addEventListener('click', resetarValores);
    elementos.compartilharBtn.addEventListener('click', compartilharResultado);
    elementos.outroLadoBtn.addEventListener('click', outroLado);
    elementos.fecharResultado.addEventListener('click', fecharResultado);
    
    // Fechar resultado com ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && elementos.resultadoContainer.classList.contains('mostrar')) {
            fecharResultado();
        }
    });
    
    // Easter egg - digitar "ex-namorado"
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') return;
        
        // Detecta digitação para o easter egg
        easterEggDetector(e.key);
    });
}

// ===== ATUALIZAÇÃO DOS SLIDERS =====
function atualizarValoresSliders() {
    elementos.valorP.textContent = elementos.pensamentos.value;
    elementos.valorS.textContent = elementos.sintomas.value;
    elementos.valorC.textContent = elementos.conexao.value;
    elementos.valorT.textContent = elementos.tempo.value;
}

// ===== CÁLCULO DO AMOR =====
function calcularAmor() {
    const P = parseFloat(elementos.pensamentos.value);
    const S = parseFloat(elementos.sintomas.value);
    const C = parseFloat(elementos.conexao.value);
    const T = parseFloat(elementos.tempo.value);
    
    // Fórmula: ❤️ = (P + S + C) × T²
    const resultado = (P + S + C) * Math.pow(T, 2);
    
    // Atualizar exibição da equação
    elementos.exibeP.textContent = P.toFixed(1);
    elementos.exibeS.textContent = S.toFixed(1);
    elementos.exibeC.textContent = C.toFixed(1);
    elementos.exibeT.textContent = T.toFixed(1);
    elementos.exibeResultado.textContent = resultado.toFixed(1);
    
    // Determinar mensagem baseada no resultado
    const mensagem = determinarMensagem(resultado);
    
    // Atualizar interface
    elementos.tituloMensagem.textContent = mensagem.titulo;
    elementos.descricaoMensagem.textContent = mensagem.descricao;
    elementos.iconeResultado.textContent = mensagem.icone;
    
    // Atualizar barra de progresso (limitada a 100 para visualização)
    const progresso = Math.min((resultado / 100) * 100, 100);
    elementos.barraProgresso.style.width = progresso + '%';
    
    // Efeitos especiais baseados no resultado
    if (resultado >= 50) {
        ativarEfeitoApaixonado();
    } else if (resultado >= 30) {
        ativarEfeitoInteresse();
    }
    
    // Mostrar resultado
    elementos.resultadoContainer.classList.add('mostrar');
    
    // Registrar no console (para o easter egg)
    console.log(`Amor calculado: ${resultado.toFixed(1)}`);
}

function determinarMensagem(resultado) {
    for (const mensagem of mensagensPorResultado) {
        if (resultado >= mensagem.min && resultado <= mensagem.max) {
            return mensagem;
        }
    }
    return mensagensPorResultado[mensagensPorResultado.length - 1];
}

// ===== EFEITOS ESPECIAIS =====
function ativarEfeitoApaixonado() {
    // Coração pulsando mais forte
    elementos.iconeResultado.classList.add('coracao-acelerado');
    
    // Tocar som (se o navegador permitir)
    tocarSomCriativo();
}

function ativarEfeitoInteresse() {
    // Efeito sutil de brilho
    elementos.resultadoContainer.style.boxShadow = '0 0 30px #ff4d6d';
}

function tocarSomCriativo() {
    // Criar um som simples com Web Audio API (sem arquivo externo)
    try {
        if (!audioCtx) {
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }
        
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        
        oscillator.type = 'sine';
        oscillator.frequency.value = 523.25; // Dó
        gainNode.gain.value = 0.1;
        
        oscillator.start();
        oscillator.stop(audioCtx.currentTime + 0.1);
    } catch (e) {
        console.log('Áudio não suportado ou bloqueado');
    }
}

// ===== RESETAR VALORES =====
function resetarValores() {
    elementos.pensamentos.value = 5;
    elementos.sintomas.value = 5;
    elementos.conexao.value = 5;
    elementos.tempo.value = 1;
    
    atualizarValoresSliders();
    fecharResultado();
}

// ===== FECHAR RESULTADO =====
function fecharResultado() {
    elementos.resultadoContainer.classList.remove('mostrar');
    elementos.iconeResultado.classList.remove('coracao-acelerado');
    elementos.resultadoContainer.style.boxShadow = 'none';
}

// ===== COMPARTILHAR =====
function compartilharResultado() {
    const resultado = elementos.exibeResultado.textContent;
    const mensagem = elementos.tituloMensagem.textContent;
    
    const texto = `💘 Meu resultado no Amorômetro: ${resultado} - ${mensagem}. Descubra o seu também!`;
    
    if (navigator.share) {
        navigator.share({
            title: 'Amorômetro',
            text: texto,
            url: window.location.href
        }).catch(() => {
            alert('Compartilhamento cancelado');
        });
    } else {
        // Fallback: copiar para área de transferência
        navigator.clipboard.writeText(texto).then(() => {
            alert('Resultado copiado para a área de transferência!');
        }).catch(() => {
            prompt('Copie o link:', texto);
        });
    }
}

// ===== E O OUTRO LADO? =====
function outroLado() {
    const valoresAtuais = {
        P: elementos.pensamentos.value,
        S: elementos.sintomas.value,
        C: elementos.conexao.value,
        T: elementos.tempo.value
    };
    
    // Gerar valores aleatórios para simular "o outro lado"
    elementos.pensamentos.value = (Math.random() * 10).toFixed(1);
    elementos.sintomas.value = (Math.random() * 10).toFixed(1);
    elementos.conexao.value = (Math.random() * 10).toFixed(1);
    elementos.tempo.value = (Math.random() * 3).toFixed(1);
    
    atualizarValoresSliders();
    calcularAmor();
    
    // Adicionar mensagem especial
    elementos.descricaoMensagem.textContent += ' (Simulação do outro lado)';
}

// ===== TROCAR FRASE ALEATÓRIA =====
function trocarFraseAleatoria() {
    setInterval(() => {
        const indice = Math.floor(Math.random() * frasesRomanticas.length);
        elementos.fraseRomantica.style.opacity = '0';
        
        setTimeout(() => {
            elementos.fraseRomantica.textContent = frasesRomanticas[indice];
            elementos.fraseRomantica.style.opacity = '1';
        }, 500);
    }, 10000); // Troca a cada 10 segundos
}

// ===== EASTER EGG DETECTOR =====
let teclasDigitadas = '';
function easterEggDetector(tecla) {
    teclasDigitadas += tecla.toLowerCase();
    
    if (teclasDigitadas.includes('ex-namorado')) {
        ativarEasterEgg();
        teclasDigitadas = '';
    }
    
    // Manter apenas as últimas 20 teclas
    if (teclasDigitadas.length > 20) {
        teclasDigitadas = teclasDigitadas.slice(-20);
    }
}

function ativarEasterEgg() {
    if (easterEggAtivo) return;
    
    easterEggAtivo = true;
    
    // Mudar tema
    document.body.style.background = 'linear-gradient(135deg, #2b2b2b, #1a1a1a)';
    document.querySelector('.container').style.background = '#333';
    document.querySelector('.container').style.color = '#fff';
    
    // Mudar fórmula
    document.querySelector('.formula').innerHTML = '❤️ = <span class="variavel">(P + S + C - SA)</span> × <span class="variavel">T²</span>';
    
    // Adicionar elemento SA (Saudade)
    const legenda = document.querySelector('.legenda-formula');
    legenda.innerHTML += '<span><strong>SA</strong> = Saudade do ex</span>';
    
    // Mostrar mensagem
    elementos.easterEgg.innerHTML = `
        <p>🎭 Modo "Ex-namorado" ativado!</p>
        <p>Agora a saudade do ex reduz o resultado...</p>
    `;
    
    // Efeito visual
    document.querySelectorAll('.slider-container').forEach(el => {
        el.style.filter = 'grayscale(50%)';
    });
    
    // Modificar o cálculo
    const calcularOriginal = calcularAmor;
    window.calcularAmor = function() {
        const P = parseFloat(elementos.pensamentos.value);
        const S = parseFloat(elementos.sintomas.value);
        const C = parseFloat(elementos.conexao.value);
        const T = parseFloat(elementos.tempo.value);
        const SA = 5; // Valor fixo de saudade
        
        const resultado = (P + S + C - SA) * Math.pow(T, 2);
        
        // ... resto do cálculo original
        elementos.exibeResultado.textContent = Math.max(0, resultado.toFixed(1));
    };
}
