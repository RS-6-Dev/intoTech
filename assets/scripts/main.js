import { encontrarMelhorVaga, gerarRecomendacaoGeral, criarContadorAnalises } from "./motor.js";
import { mostrarTexto, montarCheckboxes, lerFormulario, validarFormulario, preencherFormulario, desenharPerfil, desenharCards } from "./ui.js";
import { carregarVagas, salvarPerfil, carregarPerfil } from "./dados.js";

const registrarAnalise = criarContadorAnalises();
let vagasDisponiveis = [];

function tratarAvisoDados(status) {
    if (status.serverError) {
        mostrarTexto("status", "Erro ao carregar as vagas. Verifique o servidor local.");
    } else if (status.vazio) {
        mostrarTexto("status", "Nenhuma vaga disponível no momento.");
    }
}

function executarAnalise(perfil) {
    const resultados = vagasDisponiveis.map(vaga => vaga.calcularCompatibilidade(perfil));
    resultados.sort((a, b) => b.percentual - a.percentual);

    const melhor = encontrarMelhorVaga(resultados);
    const dica = gerarRecomendacaoGeral(vagasDisponiveis, perfil);
    const totalAnalises = registrarAnalise();

    desenharPerfil(perfil);
    desenharCards(resultados, melhor);

    if (melhor) {
        mostrarTexto("melhor-vaga", `Destaque: ${melhor.vaga.exibirResumo()} (${melhor.percentual}%)`);
    }
    
    mostrarTexto("recomendacao", dica);
    mostrarTexto("contador", `Análises realizadas nesta sessão: ${totalAnalises}`);
}

async function iniciarAplicacao() {
    mostrarTexto("status", "Carregando vagas...");
    vagasDisponiveis = await carregarVagas(tratarAvisoDados);

    if (vagasDisponiveis.length === 0) return;

    mostrarTexto("status", "");
    montarCheckboxes(vagasDisponiveis);

    const perfilSalvo = carregarPerfil();
    if (perfilSalvo !== null) {
        preencherFormulario(perfilSalvo);
        executarAnalise(perfilSalvo);
    }
}

const formulario = document.getElementById("formulario-perfil");
formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    const perfilAtual = lerFormulario();

    if (validarFormulario(perfilAtual)) {
        salvarPerfil(perfilAtual);
        executarAnalise(perfilAtual);
    }
});

iniciarAplicacao();
