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

