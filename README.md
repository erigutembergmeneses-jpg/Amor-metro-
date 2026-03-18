Crie README.md
💘 Amorômetro - A Equação do Amor
<div align="center">
https://img.shields.io/badge/vers%C3%A3o-1.0.0-ff4d6d
https://img.shields.io/badge/licen%C3%A7a-MIT-ff8fa3
https://img.shields.io/badge/status-apaixonante-success
https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white
https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white
https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black

❤️ = (P + S + C) × T²
🚀 Demonstração • 📦 Instalação • 🎮 Como Usar • 🤝 Contribuir

</div>
📖 Sobre o Projeto
O Amorômetro é uma aplicação web interativa e divertida que transforma sentimentos em números! Baseado na equação mágica ❤️ = (P + S + C) × T², o site calcula se você está realmente apaixonado ou se é apenas uma amizade.

A Fórmula Mágica
Variável	Significado	Escala
P	Pensamentos diários dedicados à pessoa	0 a 10
S	Sintomas físicos (borboletas, coração acelarado)	0 a 10
C	Conexão emocional e compatibilidade	0 a 10
T	Tempo de convivência (em meses)	0 a 3
Resultados Possíveis
Pontuação	Status	Emoji
< 15	Amizade ou indiferença	🤝
15 - 29.9	Afeto/atração inicial	✨
30 - 49.9	Forte interesse romântico	💕
≥ 50	APAIXONADO!	💘
✨ Funcionalidades
🎯 Principais
✅ Sliders interativos com atualização em tempo real

✅ Cálculo instantâneo pela fórmula do amor

✅ 4 níveis de resultado com mensagens personalizadas

✅ Barra de progresso visual animada

✅ Design responsivo para todos os dispositivos

🎨 Especiais
🔄 Botão "E o outro lado?" - Simula os sentimentos da outra pessoa

📤 Compartilhamento - Compartilhe seu resultado nas redes sociais

📝 Frases românticas - Mudam automaticamente a cada 10 segundos

🎭 Easter egg secreto - Digite "ex-namorado" e veja a mágica acontecer

❤️ Corações flutuantes - Efeito visual encantador

🎵 Efeitos sonoros - Sons criativos com Web Audio API

🎪 Efeitos Visuais
Animações CSS suaves

Cores gradientes

Sombras e brilhos

Transições fluidas

Coração pulsante para resultados altos

🚀 Tecnologias Utilizadas
<div align="center">
Frontend	Estilização	Interatividade
HTML5	CSS3	JavaScript (ES6+)
Semântico	Flexbox	Web Audio API
Acessível	Grid	LocalStorage
Responsivo	Animações	Share API
</div>
Bibliotecas e Fontes
Google Fonts - Dancing Script e Quicksand

Font Awesome - Ícones (opcional)

CSS Puro - Sem frameworks externos

📦 Instalação
Pré-requisitos
Navegador moderno (Chrome, Firefox, Edge, Safari)

Editor de código (recomendado: VS Code)

Git (opcional)

Passo a Passo
Clone o repositório

bash
git clone https://github.com/seu-usuario/amorometro.git
Entre na pasta do projeto

bash
cd amorometro
Estrutura de pastas

bash
amorometro/
│
├── index.html
├── css/
│   └── estilo.css
├── js/
│   └── script.js
└── README.md
Abra no navegador

bash
# Se tiver Python instalado
python -m http.server 8000

# Ou apenas abra o arquivo index.html
start index.html  # Windows
open index.html   # Mac
🎮 Como Usar
Modo Básico
Abra o site no navegador

Ajuste os sliders conforme seus sentimentos:

Pensamentos: Quantas vezes pensa na pessoa por dia

Sintomas: Intensidade das borboletas no estômago

Conexão: Nível de compatibilidade emocional

Tempo: Meses de convivência (máx 3)

Clique em "CALCULAR MEU AMOR"

Descubra seu resultado!

Modo Avançado
Clique em "E o outro lado?" para simular os sentimentos da outra pessoa

Use "Compartilhar" para mostrar seu resultado nas redes

Pressione ESC para fechar o resultado

Aguarde as frases românticas mudarem automaticamente

Easter Egg Secreto 🎭
Digite "ex-namorado" no teclado (enquanto navega) e ative o modo especial:

Tema escuro misterioso

Nova variável "SA" (Saudade do ex)

Fórmula modificada: ❤️ = (P+S+C-SA) × T²

🎨 Personalização
Cores
Você pode alterar o tema editando as variáveis CSS no arquivo estilo.css:

css
:root {
    --cor-primaria: #ff4d6d;     /* Rosa principal */
    --cor-secundaria: #ff8fa3;   /* Rosa claro */
    --cor-fundo: #fff0f3;        /* Fundo rosado */
    --cor-texto: #590d22;        /* Texto escuro */
    --cor-card: #ffffff;          /* Cards brancos */
}
Mensagens
Edite o array mensagensPorResultado no script.js:

javascript
const mensagensPorResultado = [
    {
        min: 0,
        max: 14.99,
        titulo: "Sua mensagem aqui",
        descricao: "Sua descrição personalizada",
        icone: "✨",
        cor: "#sua-cor"
    },
    // ... mais níveis
];
Frases Românticas
Adicione suas frases favoritas no array frasesRomanticas:

javascript
const frasesRomanticas = [
    '"Sua frase favorita" - Autor',
    '"Outra frase inspiradora" - Poeta',
    // ... adicione quantas quiser
];
📱 Responsividade
O Amorômetro se adapta perfeitamente a todos os dispositivos:

Dispositivo	Largura	Comportamento
Desktop	> 1024px	Layout completo com 4 sliders
Tablet	768px - 1024px	Sliders em coluna, fonte ajustada
Mobile	< 768px	Botões empilhados, padding reduzido
🎯 Roadmap
Versão 1.0 ✅
Interface básica com sliders

Cálculo da equação do amor

Mensagens personalizadas

Easter egg secreto

Versão 1.1 🔄
Histórico de resultados

Gráfico de evolução do amor

Modo escuro oficial

Mais easter eggs

Versão 2.0 🚀
Backend com banco de dados

Login de usuários

Comparação com amigos

API pública do amor

App mobile nativo

🤝 Contribuição
Contribuições são sempre bem-vindas! Veja como ajudar:

Fork o projeto

Crie uma branch (git checkout -b feature/AmazingFeature)

Commit suas mudanças (git commit -m 'Add: nova funcionalidade')

Push para a branch (git push origin feature/AmazingFeature)

Abra um Pull Request

Guidelines
Mantenha o código limpo e comentado

Teste em múltiplos navegadores

Atualize o README se necessário

Siga as boas práticas de acessibilidade

📄 Licença
Distribuído sob a licença MIT. Veja LICENSE para mais informações.

👨‍💻 Autor
Seu Nome

GitHub: @seu-usuario

LinkedIn: seu-perfil

Portfolio: seusite.com

🙏 Agradecimentos
A todos os apaixonados que testaram

Aos poetas que inspiraram as frases

Ao Vinicius de Moraes pelos versos eternos

A você, que chegou até aqui ❤️

<div align="center">
Feito com ❤️ para todos os corações apaixonados
⬆ Voltar ao topo

</div> ```
