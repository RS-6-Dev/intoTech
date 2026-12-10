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
    calcularCompatibilidade(candidato) {
        const atendidos = this.requisitos.filter(req =>
            candidato.habilidades.find(hab => hab === req) !== undefined
        );
        const faltantes = this.requisitos.filter(req =>
            candidato.habilidades.find(hab => hab === req) === undefined
        );
        const percentualBase = (atendidos.length / this.requisitos.length) * 100;

        let bonusExperiencia = 0;
        if (candidato.experiencia === "6meses") bonusExperiencia = 1;
        else if (candidato.experiencia === "2anos") bonusExperiencia = 3;
        else if (candidato.experiencia === "3mais") bonusExperiencia = 5;

        const percentualFinal = Math.min(100, Math.round(percentualBase + bonusExperiencia));
        return {
            vaga: this, atendidos, faltantes,
            percentual: percentualFinal
        };
    }
}

export class VagaFrontEnd extends Vaga{
    constructor(id, empresa, cargo, requisitos, modalidade, local){
        super(id, empresa, cargo, requisitos, modalidade, local);
        this.area = "Front-End";
        this.requisitosBaseFrontEnd = ["HTML5", "CSS3", "JavaScript", "React", "Figma", "UI/UX", "APIs REST"];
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

export function encontrarMelhorVaga(resultados) {
    if (resultados.length === 0) return null;

    return resultados.reduce((melhor, atual) => {
        if (atual.percentual > melhor.percentual) {
            return atual;
        }
        return melhor;
    });
}

export function gerarRecomendacaoGeral(todasAsVagas, candidato) {
    const todasFaltantes = [];

    todasAsVagas.forEach(vaga => {
        const { faltantes } = vaga.calcularCompatibilidade(candidato);
        faltantes.forEach(hab => todasFaltantes.push(hab));
    });

    if (todasFaltantes.length === 0) {
        return "Perfil completo! Você atende aos requisitos técnicos de todas as vagas disponíveis.";
    }

    const maisPedida = todasFaltantes.reduce((vencedora, atual) => {
        const qtdAtual = todasFaltantes.filter(h => h === atual).length;
        const qtdVencedora = todasFaltantes.filter(h => h === vencedora).length;
        return qtdAtual > qtdVencedora ? atual : vencedora;
    });

    const frequencia = todasFaltantes.filter(h => h === maisPedida).length;
    return `Dica bônus: estude ${maisPedida} para evoluir mais rápido (exigida em ${frequencia} de ${todasAsVagas.length} vagas).`;
}
export function criarContadorAnalises() {
    let totalAnalises = 0;
    return function registrar() {
        totalAnalises++;
        return totalAnalises;
    };
}

