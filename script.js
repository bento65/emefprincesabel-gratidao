const mensagens = [
    { 
        texto: "À equipe da Escola Princesa Isabel: obrigado por cada café e cada desafio superado juntos!", 
        autor: "Eclesiastes 3:1 - Para tudo há uma ocasião certa." 
    },
    { 
        texto: "Mudar de Local de trabalho é um novo ciclo, mas levo o aprendizado que tive com cada um de vocês.", 
        autor: "1 Coríntios 16:14 - Façam tudo com amor." 
    },
    { 
        texto: "O trabalho na escola me ensinou que a educação se faz com união. Vocês são incríveis!", 
        autor: "Salmos 119:105 - Tua palavra é luz." 
    },
    { 
        texto: "A Bíblia diz que há um tempo certo para cada propósito. Meu tempo na EMEF Princesa Isabel foi de muito aprendizado. Hoje, parto para uma nova missão na Secretaria de Planejamento e Desenvolvimento com o coração tranquilo e grato. Que Deus abençoe a todos!", 
        autor: "Isaías 40:31 - Os que esperam no Senhor renovam suas forças.",
        especial: true 
    }
];

let indiceAtual = 0;
const mural = document.getElementById('mural');

function mostrarProxima() {
    mural.innerHTML = ""; 
    const msg = mensagens[indiceAtual];
    const card = document.createElement('div');
    card.className = msg.especial ? 'card gold-card' : 'card';
    
    card.innerHTML = `
        <p style="font-style: italic; font-weight: 500;">"${msg.texto}"</p>
        <strong style="display: block; margin-top: 15px; font-size: 0.9rem;">- ${msg.autor}</strong>
    `;

    mural.appendChild(card);
    setTimeout(() => card.classList.add('active'), 10);
    indiceAtual = (indiceAtual + 1) % mensagens.length;
}

window.onload = mostrarProxima;