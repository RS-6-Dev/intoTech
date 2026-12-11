import { classificarCompatibilidade } from "./motor.js";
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
                habilidades.push(req);}
        });
    });

    habilidades.forEach((hab, indice) => {
        const item = document.createElement("div");
        item.classList.add("item-habilidade");
        item.innerHTML = `
            <input type="checkbox" id="hab-${indice}" value="${hab}">
            <label for="hab-${indice}">${hab}</label>`;
        caixa.appendChild(item);
    });
}

export function lerFormulario() {
    const nome = document.getElementById("nome").value.trim();
    const experiencia = document.getElementById("experiencia").value;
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
    
// Devolve o perfil salvo ao formulário.
export function preencherFormulario(perfil) {
    document.getElementById("nome").value = perfil.nome;
    document.getElementById("experiencia").value = perfil.experiencia;

    const caixas = document.querySelectorAll("#lista-habilidades input");
    caixas.forEach(caixa => {
        if (perfil.habilidades.find(h => h === caixa.value) !== undefined) {
            caixa.checked = true;
        }
    });
}

// cards das vagas e destaque da melhor 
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

export function desenharPerfil(perfil) {
    const caixa = document.getElementById("perfil-resumo");
    caixa.innerHTML = "";

    const titulo = document.createElement("h3");
    titulo.textContent = "Perfil do candidato";
    caixa.appendChild(titulo);

    adicionarLinha(caixa, "Nome", perfil.nome);
    adicionarLinha(caixa, "Área de interesse", perfil.areaInteresse);
    adicionarLinha(caixa, "Experiência", perfil.experiencia + " meses");
    adicionarLinha(caixa, "Habilidades", listaEmTexto(perfil.habilidades));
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
