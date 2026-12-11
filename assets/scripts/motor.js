export class Vaga{
    constructor(id, empresa, cargo, requisitos, modalidade, local){
        this.id = id;
        this.empresa = empresa;
        this.cargo = cargo;
        this.requisitos = requisitos;
        this.modalidade = modalidade;
        this.local = local;
    }  
    exibirResumo(){
        return `${this.empresa} · ${this.cargo}`;
    }  
// Regra: percentual = habilidades atendidas ÷ total de requisitos da vaga.     
    calcularCompatibilidade(candidato) {
        const atendidos = this.requisitos.filter(req =>
            candidato.habilidades.find(hab => hab === req) !== undefined
        );
        const faltantes = this.requisitos.filter(req =>
            candidato.habilidades.find(hab => hab === req) === undefined
        );
        const percentual = this.requisitos.length > 0
            ? Math.round((atendidos.length / this.requisitos.length) * 100)
            : 0;
        return { vaga: this, atendidos, faltantes, percentual };
    }
}

export class VagaFrontEnd extends Vaga{
    constructor(id, empresa, cargo, requisitos, modalidade, local){
        super(id, empresa, cargo, requisitos, modalidade, local);
        this.stack = requisitos.find(r => r === "React" || r === "Angular") || "JavaScript";
    }
    exibirResumo(){
        return `${super.exibirResumo()} (${this.stack})`
    }
}

/*candidato para teste antes de ligar no HTML
export const candidatoPadrao = {
    nome: "João da Silva",
    areaInteresse: "Front-End",
    experiencia: "2anos", // valores estabelecidos: "0", "6meses", "2anos", "3mais"
    habilidades: ["HTML5", "CSS3", "JavaScript", "React", "Git"]
}; */

//Calculando a compatibilidade entre candidato e vaga.

export function classificarCompatibilidade(percentual) {
    if (percentual >= 80) {
        return "Alta compatibilidade";
    } else if (percentual >= 50) {
        return "Média compatibilidade";
    } else {
        return "Baixa compatibilidade";
    }
}
// Em caso de empate no percentual, vence a vaga que aparece primeiro na lista
export function encontrarMelhorVaga(resultados) {
    if (resultados.length === 0) return null;

    return resultados.reduce((melhor, atual) => {
        if (atual.percentual > melhor.percentual) {
            return atual;
        }
        return melhor;
    });
}
// callback
export function analisarVagas (vagas, candidato, aoFinalizar){
    const resultados = vagas.map(vaga => vaga.calcularCompatibilidade(candidato));
    if (aoFinalizar){
        aoFinalizar(resultados);
    }
    return resultados;
}
//Critério: a habilidade que mais falta entre as vagas é a prioridade de estudo.
export function gerarRecomendacao(resultados) {
    if (resultados.length === 0){
        return "Nenhuma vaga disponível para gerar recomendação.";
    }
    const todasFaltantes = [];
    resultados.forEach(res =>{
        res.faltantes.forEach(hab=> todasFaltantes.push(hab));
    });
    if (todasFaltantes.length === 0){
        return "Perfil completo! Você atende aos requisitos técnicos de todas as vagas disponíveis.";
    }

    const maisPedida = todasFaltantes.reduce((vencedora, atual) => {
    const qtdAtual = todasFaltantes.filter(h => h === atual).length;
    const qtdVencedora = todasFaltantes.filter(h => h === vencedora).length;
       return qtdAtual > qtdVencedora ? atual : vencedora;
    });

    const frequencia = todasFaltantes.filter(h => h === maisPedida).length;
    return `Dica bônus: estude ${maisPedida} para evoluir mais rápido (exigida em ${frequencia} de ${resultados.length} vagas).`;
}

//Closure ("totalAnalises")
export function criarContadorAnalises() {
    let totalAnalises = 0;
    return function registrar() {
        totalAnalises++;
        return totalAnalises;
    };
}

