// Elementos dos semáforos
const direcoes = ['norte', 'sul', 'leste', 'oeste'];
const semaforos = {};

direcoes.forEach(dir => {
    semaforos[dir] = {
        vermelho: document.getElementById(`${dir}-v`),
        amarelo: document.getElementById(`${dir}-a`),
        verde: document.getElementById(`${dir}-z`)
    };
});

const status = document.getElementById('status');
const descricao = document.getElementById('descricao');

function limpar(direcao) {
    semaforos[direcao].vermelho.classList.remove('vermelho');
    semaforos[direcao].amarelo.classList.remove('amarelo');
    semaforos[direcao].verde.classList.remove('verde');
}

function setLuz(direcao, cor) {
    limpar(direcao);
    if (cor === 'vermelho') semaforos[direcao].vermelho.classList.add('vermelho');
    if (cor === 'amarelo') semaforos[direcao].amarelo.classList.add('amarelo');
    if (cor === 'verde') semaforos[direcao].verde.classList.add('verde');
}

function cicloSemaforico() {
    // FASE 1: Norte-Sul Aberto (3s)
    setTimeout(() => {
        status.textContent = 'FASE 1';
        descricao.textContent = 'N-S ABERTO';
        setLuz('norte', 'verde');
        setLuz('sul', 'verde');
        setLuz('leste', 'vermelho');
        setLuz('oeste', 'vermelho');
    }, 0);

    // FASE 2: Transição (1s)
    setTimeout(() => {
        status.textContent = 'FASE 2';
        descricao.textContent = 'TRANSIÇÃO';
        setLuz('norte', 'amarelo');
        setLuz('sul', 'amarelo');
        setLuz('leste', 'vermelho');
        setLuz('oeste', 'vermelho');
    }, 3000);

    // FASE 3: Leste-Oeste Aberto (3s)
    setTimeout(() => {
        status.textContent = 'FASE 3';
        descricao.textContent = 'L-O ABERTO';
        setLuz('norte', 'vermelho');
        setLuz('sul', 'vermelho');
        setLuz('leste', 'verde');
        setLuz('oeste', 'verde');
    }, 4000);

    // FASE 4: Transição (1s)
    setTimeout(() => {
        status.textContent = 'FASE 4';
        descricao.textContent = 'TRANSIÇÃO';
        setLuz('norte', 'vermelho');
        setLuz('sul', 'vermelho');
        setLuz('leste', 'amarelo');
        setLuz('oeste', 'amarelo');
    }, 7000);
}

// Inicia o ciclo
cicloSemaforico();

// Repete a cada 8 segundos (3+1+3+1)
setInterval(cicloSemaforico, 8000);


