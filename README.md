# Exercício Cypress - Agenda de Contatos (EBAC)

Projeto de testes automatizados com **Cypress**, cobrindo as funcionalidades de
**inclusão**, **alteração** e **remoção** de contato na aplicação:

🔗 https://ebac-agenda-contatos-tan.vercel.app/

## Estrutura do projeto

```
exercicio_cypress/
├── cypress/
│   ├── e2e/
│   │   └── agenda-contatos.cy.js   # Cenários de teste (inclusão, alteração, remoção)
│   └── support/
│       ├── commands.js             # Comandos customizados (preencher form, localizar contato, etc.)
│       └── e2e.js
├── cypress.config.js                # baseUrl apontando para a aplicação
├── package.json
└── README.md
```

## Como rodar

```bash
npm install
npx cypress open     # modo interativo (recomendado para ajustar seletores)
# ou
npx cypress run      # modo headless
```

## ⚠️ Importante: ajuste de seletores

Os seletores usados em `cypress/support/commands.js` e no spec foram montados
de forma resiliente (por `placeholder`, `name`, `type`, `aria-label`, texto do
botão), pois a aplicação é uma SPA em React sem `data-testid` conhecidos
publicamente. Ao rodar `npx cypress open` pela primeira vez:

1. Abra o teste no navegador do Cypress.
2. Se algum passo falhar por não encontrar um campo/botão, abra o DevTools
   (F12) na aplicação real, veja o atributo correto do elemento (ex.:
   `placeholder="Nome completo"`, `id="phone"`, classe do botão de
   editar/excluir etc.).
3. Ajuste apenas a linha correspondente em `commands.js` ou no spec — o
   restante do teste continua funcionando normalmente.

## Como subir para o repositório do curso na branch `exercicio_cypress`

A partir da raiz do repositório do curso (clonado localmente):

```bash
# cria e muda para a nova branch
git checkout -b exercicio_cypress

# copie o conteúdo desta pasta (exercicio_cypress/) para dentro do repositório do curso
# por exemplo, em uma subpasta:
cp -r /caminho/para/exercicio_cypress ./exercicio_cypress

git add exercicio_cypress
git commit -m "Adiciona testes Cypress: inclusão, alteração e remoção de contato"
git push origin exercicio_cypress
```

Depois é só copiar o link do repositório (apontando para a branch
`exercicio_cypress`) e enviar na plataforma da EBAC.
