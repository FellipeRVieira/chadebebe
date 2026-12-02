/* Monta o calendário do mês do evento e marca o dia com um coração. */

const evento = {
    ano: 2027,
    mes: 0, // 0 = janeiro
    dia: 23
};

const diasDaSemana = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];

const coracao = `
    <svg width="52" height="46" viewBox="0 0 52 46" fill="none">
        <path class="coracao" d="M26 42 C 8 31, 2 22, 5 13 C 9 2, 22 3, 26 13 C 31 2, 45 3, 47 14 C 50 25, 38 35, 24 43" stroke="#B58A78" stroke-width="2.8" stroke-linecap="round"></path>
    </svg>
`;

function criarCelula(texto, classe) {
    const celula = document.createElement('span');
    celula.textContent = texto;

    if (classe) {
        celula.className = classe;
    }

    return celula;
}

function montarCalendario() {
    const calendario = document.getElementById('calendario');
    const primeiroDia = new Date(evento.ano, evento.mes, 1).getDay();
    const totalDeDias = new Date(evento.ano, evento.mes + 1, 0).getDate();

    // Cabeçalho com os dias da semana
    diasDaSemana.forEach((letra) => {
        calendario.appendChild(criarCelula(letra, 'calendario-semana'));
    });

    // Espaços vazios antes do dia 1
    for (let i = 0; i < primeiroDia; i++) {
        calendario.appendChild(criarCelula(''));
    }

    // Dias do mês
    for (let dia = 1; dia <= totalDeDias; dia++) {
        const celula = criarCelula(dia);

        if (dia === evento.dia) {
            celula.className = 'calendario-destaque';
            celula.insertAdjacentHTML('beforeend', coracao);
        }

        calendario.appendChild(celula);
    }
}

montarCalendario();

/* Respeita "reduzir movimento": desliga o piscar dos olhos do ursinho. */
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.pisca-smil').forEach(function (a) { a.remove(); });
}
