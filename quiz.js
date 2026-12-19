const perguntasQuiz = [
    {
        pergunta: "O que são polímeros?",
        alternativas: [
            "Moléculas formadas pela união repetida de monômeros.",
            "Moléculas compostas exclusivamente por lipídios.",
            "Estruturas formadas apenas por uma unidade química.",
            "Substâncias que não possuem átomos de carbono."
        ],
        correta: 0,
        explicacao: "Polímeros são macromoléculas formadas pela união repetida de pequenas unidades chamadas monômeros."
    },
    {
        pergunta: "Qual alternativa apresenta exemplos de polímeros naturais citados no site?",
        alternativas: [
            "Polietileno e PVC.",
            "Celulose e amido.",
            "Poliéster e polietileno.",
            "Apenas garrafas e sacolas."
        ],
        correta: 1,
        explicacao: "A celulose e o amido são exemplos de polímeros naturais, de origem biológica."
    },
    {
        pergunta: "Qual é uma consequência ambiental do descarte inadequado de polímeros sintéticos?",
        alternativas: [
            "Aumento da produção de oxigênio nos oceanos.",
            "Desaparecimento imediato de todos os resíduos.",
            "Poluição dos oceanos e ingestão de resíduos por animais marinhos.",
            "Transformação dos plásticos em nutrientes para os peixes."
        ],
        correta: 2,
        explicacao: "Esses resíduos podem poluir os oceanos e ser ingeridos por animais marinhos."
    },
    {
        pergunta: "Uma característica dos lipídios apresentada no MacroLab é:",
        alternativas: [
            "Serem solúveis em água.",
            "Serem insolúveis em água e solúveis em solventes orgânicos.",
            "Serem formados somente por nitrogênio.",
            "Não participarem de estruturas celulares."
        ],
        correta: 1,
        explicacao: "Os lipídios são hidrofóbicos: não se dissolvem em água, mas são solúveis em solventes orgânicos."
    },
    {
        pergunta: "Qual é a função dos fosfolipídios mencionada na página sobre lipídios?",
        alternativas: [
            "Formar a estrutura da membrana plasmática.",
            "Armazenar as informações genéticas.",
            "Transportar oxigênio no sangue.",
            "Formar diretamente os monossacarídeos."
        ],
        correta: 0,
        explicacao: "Os fosfolipídios formam a estrutura da membrana plasmática das células."
    },
    {
        pergunta: "Como são classificados os carboidratos formados por uma única unidade de açúcar?",
        alternativas: [
            "Polissacarídeos.",
            "Dissacarídeos.",
            "Monossacarídeos.",
            "Aminoácidos."
        ],
        correta: 2,
        explicacao: "Monossacarídeos são os açúcares mais simples, formados por uma única unidade."
    },
    {
        pergunta: "Qual alternativa contém apenas exemplos de dissacarídeos apresentados no site?",
        alternativas: [
            "Glicose e frutose.",
            "Sacarose e lactose.",
            "Amido e celulose.",
            "Glicose e celulose."
        ],
        correta: 1,
        explicacao: "Sacarose e lactose são exemplos de dissacarídeos, formados pela união de dois monossacarídeos."
    },
    {
        pergunta: "As proteínas são macromoléculas formadas pela união de quais unidades?",
        alternativas: [
            "Nucleotídeos.",
            "Monossacarídeos.",
            "Ácidos graxos.",
            "Aminoácidos."
        ],
        correta: 3,
        explicacao: "As proteínas são formadas por cadeias de aminoácidos unidos por ligações peptídicas."
    },
    {
        pergunta: "Qual é a função dos anticorpos, de acordo com a página sobre proteínas?",
        alternativas: [
            "Armazenar energia de longo prazo.",
            "Identificar e neutralizar vírus e bactérias.",
            "Formar a parede das garrafas PET.",
            "Armazenar a informação genética no DNA."
        ],
        correta: 1,
        explicacao: "Os anticorpos são proteínas de defesa que identificam e neutralizam vírus e bactérias."
    },
    {
        pergunta: "Qual diferença entre DNA e RNA está correta?",
        alternativas: [
            "O DNA possui uracila, enquanto o RNA possui timina.",
            "O DNA geralmente tem fita simples, enquanto o RNA tem fita dupla.",
            "O DNA possui timina e desoxirribose; o RNA possui uracila e ribose.",
            "DNA e RNA possuem exatamente as mesmas bases e o mesmo açúcar."
        ],
        correta: 2,
        explicacao: "O DNA apresenta desoxirribose e timina; o RNA apresenta ribose e uracila. O DNA costuma ter duas fitas e o RNA, uma."
    }
];

let indiceAtual = 0;
let totalAcertos = 0;
let respostaConfirmada = false;

const perguntaTexto = document.getElementById("perguntaTexto");
const alternativas = document.getElementById("alternativas");
const feedbackQuiz = document.getElementById("feedbackQuiz");
const numeroQuestao = document.getElementById("numeroQuestao");
const pontuacaoAtual = document.getElementById("pontuacaoAtual");
const quizProgresso = document.getElementById("quizProgresso");
const confirmarResposta = document.getElementById("confirmarResposta");
const proximaQuestao = document.getElementById("proximaQuestao");
const quizPainel = document.getElementById("quizPainel");
const resultadoQuiz = document.getElementById("resultadoQuiz");

function carregarQuestao() {
    const questao = perguntasQuiz[indiceAtual];

    respostaConfirmada = false;

    perguntaTexto.textContent = questao.pergunta;
    numeroQuestao.textContent = `Questão ${indiceAtual + 1} de ${perguntasQuiz.length}`;
    pontuacaoAtual.textContent = `Acertos: ${totalAcertos}`;

    quizProgresso.style.width = `${(indiceAtual / perguntasQuiz.length) * 100}%`;

    feedbackQuiz.textContent = "";
    feedbackQuiz.className = "quiz-feedback";
    alternativas.innerHTML = "";

    questao.alternativas.forEach((alternativa, indice) => {
        const label = document.createElement("label");
        label.className = "quiz-opcao";

        const radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "resposta";
        radio.value = indice;

        const texto = document.createElement("span");
        texto.textContent = alternativa;

        label.append(radio, texto);
        alternativas.appendChild(label);
    });

    confirmarResposta.hidden = false;
    confirmarResposta.disabled = false;
    proximaQuestao.hidden = true;
}

function verificarResposta() {
    if (respostaConfirmada) return;

    const selecionada = document.querySelector('input[name="resposta"]:checked');

    if (!selecionada) {
        feedbackQuiz.textContent = "Selecione uma alternativa antes de confirmar.";
        feedbackQuiz.className = "quiz-feedback quiz-aviso";
        return;
    }

    respostaConfirmada = true;

    const questao = perguntasQuiz[indiceAtual];
    const acertou = Number(selecionada.value) === questao.correta;

    if (acertou) {
        totalAcertos++;
    }

    document.querySelectorAll(".quiz-opcao").forEach((opcao, indice) => {
        opcao.classList.add("quiz-bloqueada");
        opcao.querySelector("input").disabled = true;

        if (indice === questao.correta) {
            opcao.classList.add("quiz-correta");
        } else if (indice === Number(selecionada.value)) {
            opcao.classList.add("quiz-errada");
        }
    });

    feedbackQuiz.textContent =
        `${acertou ? "Muito bem! Você acertou. " : "Não foi dessa vez. "}${questao.explicacao}`;

    feedbackQuiz.className =
        `quiz-feedback ${acertou ? "quiz-feedback-correto" : "quiz-feedback-errado"}`;

    pontuacaoAtual.textContent = `Acertos: ${totalAcertos}`;

    quizProgresso.style.width =
        `${((indiceAtual + 1) / perguntasQuiz.length) * 100}%`;

    confirmarResposta.hidden = true;
    proximaQuestao.hidden = false;

    proximaQuestao.textContent =
        indiceAtual === perguntasQuiz.length - 1
            ? "Ver resultado"
            : "Próxima questão";
}

function avancarQuestao() {
    if (!respostaConfirmada) return;

    indiceAtual++;

    if (indiceAtual < perguntasQuiz.length) {
        carregarQuestao();
    } else {
        mostrarResultado();
    }
}

function mostrarResultado() {
    quizPainel.hidden = true;
    resultadoQuiz.hidden = false;

    const percentual = Math.round(
        (totalAcertos / perguntasQuiz.length) * 100
    );

    let mensagem =
        "Continue estudando! Revisar os conteúdos do MacroLab vai ajudar você a melhorar.";

    if (totalAcertos >= 9) {
        mensagem = "Excelente! Você demonstrou ótimo domínio dos conteúdos.";
    } else if (totalAcertos >= 7) {
        mensagem = "Muito bom! Você compreendeu grande parte dos assuntos.";
    } else if (totalAcertos >= 5) {
        mensagem = "Bom trabalho! Você já conhece alguns conceitos, mas pode revisar os temas.";
    }

    document.getElementById("mensagemResultado").textContent = mensagem;

    document.getElementById("detalheResultado").textContent =
        `Você acertou ${totalAcertos} de ${perguntasQuiz.length} questões (${percentual}%).`;
}

function reiniciarQuiz() {
    indiceAtual = 0;
    totalAcertos = 0;

    quizPainel.hidden = false;
    resultadoQuiz.hidden = true;

    carregarQuestao();
}

confirmarResposta.addEventListener("click", verificarResposta);
proximaQuestao.addEventListener("click", avancarQuestao);

document.getElementById("reiniciarQuiz")
    .addEventListener("click", reiniciarQuiz);

carregarQuestao();
