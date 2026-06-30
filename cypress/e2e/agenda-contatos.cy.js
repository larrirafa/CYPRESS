/// <reference types="cypress" />

// Gera dados de um contato com nome unico (timestamp + numero aleatorio).
// Isso evita colisao de nomes entre os testes, ja que a aplicacao usa
// uma base de dados persistida (os contatos criados continuam existindo
// entre execucoes).
function gerarContato(prefixo) {
  const sufixo = `${Date.now()}-${Math.floor(Math.random() * 100000)}`;
  return {
    nome: `${prefixo} ${sufixo}`,
    telefone: "11987654321",
    email: `${prefixo.toLowerCase().replace(/\s+/g, ".")}.${sufixo}@email.com`,
  };
}

describe("Agenda de Contatos - EBAC", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it("Deve incluir um novo contato com sucesso", () => {
    const contato = gerarContato("Maria Inclusao");

    cy.cadastrarContato(contato);

    cy.contains(contato.nome).should("be.visible");
    cy.contains(contato.telefone).should("exist");
  });

  it("Deve alterar um contato existente com sucesso", () => {
    const contatoOriginal = gerarContato("Maria Alteracao");
    // Nome totalmente diferente do original (sem usa-lo como substring),
    // para que a checagem "not.exist" do nome original nao seja afetada
    // pelo fato de cy.contains() fazer busca por substring.
    const contatoEditado = gerarContato("Joana Editada");

    cy.cadastrarContato(contatoOriginal);
    cy.contains(contatoOriginal.nome).should("be.visible");

    cy.clicarEditarContato(contatoOriginal.nome);

    cy.campoNome().clear().type(contatoEditado.nome);
    cy.campoTelefone().clear().type(contatoEditado.telefone);
    cy.campoEmail().clear().type(contatoEditado.email);
    cy.botaoSalvar().click();

    cy.contains(contatoEditado.nome).should("be.visible");
    cy.contains(contatoOriginal.nome).should("not.exist");
  });

  it("Deve remover um contato com sucesso", () => {
    const contato = gerarContato("Maria Remocao");

    cy.cadastrarContato(contato);
    cy.contains(contato.nome).should("be.visible");

    cy.clicarExcluirContato(contato.nome);

    // Caso a aplicacao exiba um modal de confirmacao
    cy.get("body").then(($body) => {
      const confirmBtn = $body.find(
        'button:contains("Confirmar"), button:contains("Sim"), button:contains("OK")'
      );
      if (confirmBtn.length) {
        cy.wrap(confirmBtn.first()).click();
      }
    });

    // O campo "Nome" do formulario pode reter o texto digitado
    cy.campoNome().clear();

    cy.contains(contato.nome).should("not.exist");
  });
});
