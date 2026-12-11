# intoTECH — Simulador de Compatibilidade Front-End Júnior

Aplicação web desenvolvida como Projeto Final do Módulo 01 (Desenvolvedor Front-End React) para conectar candidatos em início de carreira a vagas de Desenvolvedor(a) Front-End Júnior. O sistema calcula o percentual de aderência técnica para cada vaga disponível, destaca a melhor oportunidade e indica uma habilidade prioritária para estudo.

---

## Como Executar o Projeto
1. Clone ou baixe este repositório em sua máquina.
2. Abra a pasta raiz do projeto no **VS Code** (certifique-se de ter a extensão **Live Server** instalada).
3. Clique com o botão direito no arquivo `index.html` e selecione **"Open with Live Server"** (necessário para que o `fetch` carregue o arquivo `vagas.json` sem bloqueio de CORS).

---

## Regras de Negócio Adotadas

### 1. Cálculo de Compatibilidade
Para cada vaga carregada do catálogo (`vagas.json`), o sistema compara os requisitos técnicos exigidos com as habilidades marcadas pelo candidato no formulário:
* **Base técnica:** `(Quantidade de requisitos atendidos / Total de requisitos da vaga) * 100` (arredondado).
* **Critério de desempate:** Em caso de empate no percentual, prevalece a vaga que aparece primeiro no catálogo.
* **Classificação visual:**
  * **80% a 100%:** Alta compatibilidade (Verde)
  * **50% a 79%:** Média compatibilidade (Amarelo)
  * **0% a 49%:** Baixa compatibilidade (Vermelho)

### 2. Dica Bônus de Estudo
O sistema cruza o perfil do candidato com todas as vagas disponíveis, contabiliza todas as tecnologias faltantes e recomenda o estudo da habilidade com maior recorrência no catálogo.

---

## Conceitos do Módulo 01 Aplicados
* **Programação Orientada a Objetos (POO) e Herança (`motor.js`):** Classe base `Vaga` com atributos gerais e método `calcularCompatibilidade()`, estendida pela subclasse `VagaFrontEnd` que identifica a stack principal (`React`, `Angular` ou `JavaScript`) e sobrescreve o resumo.
* **Métodos de Array (`motor.js`, `dados.js`, `ui.js`):** Uso de `.filter()`, `.find()`, `.map()`, `.forEach()`, `.sort()` e `.reduce()` para filtragem de requisitos, instanciação de objetos e seleção da vaga de maior aderência.
* **Closure e Callback (`motor.js`, `main.js`, `dados.js`):** `criarContadorAnalises()` preserva o contador de análises da sessão sem variáveis globais; callbacks são utilizados no tratamento de status do carregamento de dados e na análise das vagas.
* **Assincronismo e `fetch` (`dados.js`):** Carregamento assíncrono do catálogo `vagas.json` utilizando `async/await`, verificação de `response.ok` e tratamento de estados (`carregando`, `vazio` e `erro`) com `try/catch`.
* **DOM, Formulários e `localStorage` (`ui.js`, `dados.js`, `main.js`):** Validação de formulário com feedback visual por campo, manipulação dinâmica do DOM e persistência do perfil do candidato no navegador usando `JSON.stringify` e `JSON.parse`.
* **HTML Semântico, Acessibilidade e CSS Mobile-First (`index.html`, `style.css`):** Uso de tags semânticas (`header`, `main`, `section`, `fieldset`, `legend`, `article`, `footer`), foco visível para teclado e layout responsivo em Flexbox construído a partir de telas mobile.

---

## Arquitetura Cliente-Servidor no Projeto
Na arquitetura cliente-servidor, o navegador (**cliente**) solicita recursos a um **servidor** via protocolo HTTP e processa a resposta para exibição na tela. Neste projeto, o arquivo `assets/data/vagas.json` atua como a fonte de dados externa servida pelo servidor local (Live Server), sendo requisitado de forma assíncrona via `fetch()` pela camada de dados (`dados.js`) antes de ser convertido em instâncias de `VagaFrontEnd`.

---

## Melhorias Futuras
* Permitir que o candidato selecione até 3 vagas específicas para comparação direta.
* Adicionar filtros por modalidade de trabalho (Remoto, Híbrido, Presencial) e localização.
* Implementar alternância de tema claro e escuro (`dark mode`) com persistência no `localStorage`.
* Utilizar o tempo de experiência informado como critério de desempate entre vagas com o mesmo percentual técnico.
