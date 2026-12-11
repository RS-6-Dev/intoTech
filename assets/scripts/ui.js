import { classificarCompatibilidade } from "./motor.js";

// Captura e validação do formulário =====
export function mostrarTexto(id, texto) {
    document.getElementById(id).textContent = texto;
}
export function montarCheckboxes(vagas) {
    const caixa = document.getElementById("lista-habilidades");
    caixa.innerHTML = "";

    const habilidades = [];
    vagas.forEach(vaga => {
        vaga.requisitos.forEach(req => {
            if (habilidades.find(h => h === req) === undefined) {
                habilidades.push(req);
            }
        });
    });

    habilidades.forEach((hab, indice) => {
        const item = document.createElement("div");
        item.classList.add("item-habilidade");
        item.innerHTML = `
            <input type="checkbox" id="hab-${indice}" value="${hab}">
            <label for="hab-${indice}">${hab}</label>
        `;
        caixa.appendChild(item);
    });
}

export function lerFormulario() {
    const nome = document.getElementById("nome").value.trim();
    let experiencia = ""; // Experiência: percorre os botões de rádio e guarda o texto do que estiver marcado
    const opcoes = document.querySelectorAll(".opcao-experiencia");
    opcoes.forEach(opcao => {
        if (opcao.checked) {
            experiencia = opcao.value;
        }
    });

    const habilidades = [];
    const caixas = document.querySelectorAll("#lista-habilidades input");
    caixas.forEach(caixa => {
        if (caixa.checked) {
            habilidades.push(caixa.value);
        }
    });

    return {
        nome: nome,
        areaInteresse: "Front-End",
        experiencia: experiencia,
        habilidades: habilidades
    };
}

// Devolve true se o perfil está válido; senão mostra as mensagens de erro ao lado dos campos.
export function validarFormulario(perfil) {
    let valido = true;
    mostrarTexto("erro-nome", "");
    mostrarTexto("erro-experiencia", "");
    mostrarTexto("erro-habilidades", "");

    if (perfil.nome === "") {
        mostrarTexto("erro-nome", "Informe o seu nome.");
        valido = false;
    }
    if (perfil.experiencia === "") {
        mostrarTexto("erro-experiencia", "Selecione o tempo de experiência.");
        valido = false;
    }
    if (perfil.habilidades.length === 0) {
        mostrarTexto("erro-habilidades", "Marque pelo menos uma habilidade.");
        valido = false;
    }

    return valido;
}

// Consistência de perfil
export function preencherFormulario(perfil) {
    document.getElementById("nome").value = perfil.nome;

    const opcoes = document.querySelectorAll(".opcao-experiencia");
    opcoes.forEach(opcao => {
        if (opcao.value === perfil.experiencia) {
            opcao.checked = true;
        }
    });

    const caixas = document.querySelectorAll("#lista-habilidades input");
    caixas.forEach(caixa => {
        if (perfil.habilidades.find(h => h === caixa.value) !== undefined) {
            caixa.checked = true;
        }
    });
}
//Vagas
function listaEmTexto(lista) {
    let texto = "";
    lista.forEach(item => {
        if (texto !== "") {
            texto = texto + ", ";
        }
        texto = texto + item;
    });
    if (texto === "") {
        return "Nenhuma";
    }
    return texto;
}

function adicionarLinha(caixa, rotulo, valor) {
    const linha = document.createElement("p");
    linha.textContent = rotulo + ": " + valor;
    caixa.appendChild(linha);
}

export function desenharPerfil(perfil){
    const caixa = document.getElementById("perfil-resumo");

    let textoExperiencia = perfil.experiencia;
    if (perfil.experiencia === "ate6meses") {
        textoExperiencia = "Até 6 meses";
    } else if (perfil.experiencia === "6meses") {
        textoExperiencia = "De 6 meses a 1 ano";
    } else if (perfil.experiencia === "2anos") {
        textoExperiencia = "De 1 a 2 anos";
    } else if (perfil.experiencia === "3mais") {
        textoExperiencia = "Acima de 2 anos";
    }

    const textoHabilidades = perfil.habilidades.length > 0 
        ? perfil.habilidades.join(", ") 
        : "Nenhuma";
         caixa.innerHTML = `
        <h3>Perfil do candidato</h3>
        <p><strong>Nome:</strong> ${perfil.nome}</p>
        <p><strong>Área de interesse:</strong> ${perfil.areaInteresse}</p>
        <p><strong>Experiência:</strong> ${textoExperiencia}</p>
        <p><strong>Habilidades:</strong> ${textoHabilidades}</p>
    `;
}

export function desenharCards(resultados, melhor) {
    const lista = document.getElementById("lista-vagas");
    lista.innerHTML = "";

    resultados.forEach(res => {
        const classificacao = classificarCompatibilidade(res.percentual);

        let faixa = "baixa";
        if (classificacao === "Alta compatibilidade") {
            faixa = "alta";
        } else if (classificacao === "Média compatibilidade") {
            faixa = "media";
        }

        const card = document.createElement("article");
        card.classList.add("card");
        card.classList.add(faixa);

        let selo = "";
        if (res === melhor) {
            card.classList.add("melhor");
            selo = '<p class="selo">Vaga mais compatível</p>';
        }
        const textoAtendidos = res.atendidos.length > 0 ? res.atendidos.join(", ") : "Nenhuma";
        const textoFaltantes = res.faltantes.length > 0 ? res.faltantes.join(", ") : "Nenhuma";

        // Dados vindos do vagas.json 
        card.innerHTML = selo + `
            <h3>${res.vaga.exibirResumo()}</h3>
            <p class="percentual">${res.percentual}%</p>
            <p class="classificacao">${classificacao}</p>
            <p>${res.vaga.modalidade} · ${res.vaga.local}</p>
            <p><strong>Você tem:</strong> ${listaEmTexto(res.atendidos)}</p>
            <p><strong>Faltam:</strong> ${listaEmTexto(res.faltantes)}</p>
        `;
        lista.appendChild(card);
    });
}