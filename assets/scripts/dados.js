//dados.js Carregamento de vagas (fetch) e persistência (localStorage)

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

const CHAVE_PERFIL = "intotech-perfil";

export function salvarPerfil(perfil){
    localStorage.setItem(CHAVE_PERFIL, JSON.stringify(perfil));
}
export function carregarPerfil(){
    const salvo = localStorage.getItem(CHAVE_PERFIL);
    if (salvo===null){
        return null; //primeira visita
    }
    try{
        return JSON.parse(salvo);
    } catch (error){
        console.log(error);
        return null; //se o valor estiver corrompido será tratado como 1° visita
    }
}
