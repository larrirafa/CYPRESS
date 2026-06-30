// ***********************************************
// Comandos customizados para a aplicacao
// Agenda de Contatos (https://ebac-agenda-contatos-tan.vercel.app/)
//
// O formulario (usado tanto para ADICIONAR quanto para EDITAR um
// contato) tem 3 campos na ordem: Nome, Email, Telefone, seguidos do
// botao ADICIONAR (modo cadastro) ou SALVAR/CANCELAR (modo edicao).
//
// Em vez de procurar os inputs pelo atributo placeholder/name/id (que
// pode bater com outros campos da pagina, como uma busca), localizamos
// primeiro a LINHA do formulario (o ancestral que contem o botao
// salvar/adicionar) e pegamos os inputs PELA POSICAO dentro dela.
// ***********************************************

// Localiza a linha/container do formulario de contato (a que tem o
// botao Adicionar ou Salvar) e garante que ela tenha pelo menos 3 inputs.
Cypress.Commands.add("linhaFormulario", () => {
  return cy
    .contains("button", /salvar|adicionar/i)
    .parents()
    .filter((i, el) => Cypress.$(el).find("input").length >= 3)
    .first();
});

// Campo de nome do contato (1o input da linha do formulario)
Cypress.Commands.add("campoNome", () => {
  return cy.linhaFormulario().find("input").eq(0);
});

// Campo de e-mail do contato (2o input da linha do formulario)
Cypress.Commands.add("campoEmail", () => {
  return cy.linhaFormulario().find("input").eq(1);
});

// Campo de telefone do contato (3o input da linha do formulario)
Cypress.Commands.add("campoTelefone", () => {
  return cy.linhaFormulario().find("input").eq(2);
});

// Botao de salvar/adicionar contato
Cypress.Commands.add("botaoSalvar", () => {
  return cy.contains("button", /salvar|adicionar/i);
});

// Cadastra um novo contato preenchendo o formulario e salvando
Cypress.Commands.add("cadastrarContato", (contato) => {
  cy.campoNome().clear().type(contato.nome);
  if (contato.email) {
    cy.campoEmail().clear().type(contato.email);
  }
  if (contato.telefone) {
    cy.campoTelefone().clear().type(contato.telefone);
  }
  cy.botaoSalvar().click();
});

function elementoCorresponde(el, regex) {
  const atributos = [
    el.getAttribute("placeholder"),
    el.getAttribute("name"),
    el.getAttribute("id"),
    el.getAttribute("aria-label"),
    el.getAttribute("title"),
    el.getAttribute("data-testid"),
    el.getAttribute("type"),
  ]
    .filter(Boolean)
    .join(" ");
  return regex.test(atributos);
}

// Clica no botao/icone de EDITAR do contato com o nome informado.
Cypress.Commands.add("clicarEditarContato", (nome) => {
  cy.contains(nome)
    .parents()
    .filter((i, el) => Cypress.$(el).find(".edit, .delete").length > 0)
    .first()
    .find(".edit, [class*=edit], button, a")
    .filter((i, el) => {
      const texto = (el.innerText || "").trim();
      return (
        el.classList.contains("edit") ||
        elementoCorresponde(el, /edit/i) ||
        /editar/i.test(texto)
      );
    })
    .first()
    .click();
});

// Clica no botao/icone de EXCLUIR do contato com o nome informado.
Cypress.Commands.add("clicarExcluirContato", (nome) => {
  cy.contains(nome)
    .parents()
    .filter((i, el) => Cypress.$(el).find(".edit, .delete").length > 0)
    .first()
    .find(".delete, [class*=delete], button, a")
    .filter((i, el) => {
      const texto = (el.innerText || "").trim();
      return (
        el.classList.contains("delete") ||
        elementoCorresponde(el, /delet|excl|remov/i) ||
        /excluir|remover|deletar/i.test(texto)
      );
    })
    .first()
    .click();
});
