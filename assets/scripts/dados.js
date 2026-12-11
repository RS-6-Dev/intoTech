import { VagaFrontEnd } from "./motor.js";

export async function carregarVagas(informaUsuario) {
    const url = "./assets/data/vagas.json";
    let response;
    let responseBody;
    let vagasInstanciadas;

    try {
        response = await fetch(url);
        if (response.ok == false) {
            throw Error("servidor recusou a requisição.");
        }
        responseBody = await response.json();
        vagasInstanciadas = responseBody.map(item => new VagaFrontEnd(
        item.id,
        item.empresa,
        item.cargo,
        item.requisitos,
        item.modalidade,
        item.local
    ));

    } catch (error) {
        console.log(error);
        if (informaUsuario) {
            informaUsuario({ serverError: true });
        }
        return [];
    }
    if (vagasInstanciadas.length === 0){
        if (informaUsuario){
        informaUsuario({vazio: true});
    }
    return[];
}
    return vagasInstanciadas;
}
