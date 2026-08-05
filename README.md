# Tarefa: CSS-in-JS com Styled Components

## 1. Instalar a biblioteca

No terminal, **dentro da pasta do seu projeto Vite** (o mesmo erro do `npm install`
na pasta errada da Tarefa 17 — confere se está no lugar certo antes de rodar):

```
npm install styled-components
```

## 2. Onde colocar os arquivos

Copie `CardProduto.jsx` e `App.jsx` para dentro da sua pasta `src/`,
substituindo o `App.jsx` que já existe.

## 3. Rodar

```
npm run dev
```

## Como isso responde aos requisitos da tarefa

- **Estrutura inicial** → `CardProduto` mostra nome, preço e botão, com dados
  estáticos vindos do array `produtos` em `App.jsx`.
- **Refatoração com CSS-in-JS** → todo o CSS está dentro do `.jsx`, usando
  template literals (` `` `) do `styled-components`, não em arquivo `.css` separado.
- **Estilização dinâmica** → o `Botao` lê a prop `adicionado` e escolhe a cor:
  verde (`#198754`) quando `true`, cinza (`#6c757d`) quando `false`.
- **Componentização e organização** → cada elemento visual (`Card`, `NomeProduto`,
  `Preco`, `Botao`) é seu próprio componente estilizado, nomeado pelo que ele
  representa — mesmo estando todos no mesmo arquivo.

## A ideia central (pra além do código funcionar)

Com CSS normal, você escreve uma classe `.botao-verde` num arquivo `.css` e
depois escolhe qual classe aplicar no JSX. São dois lugares para manter sincronizados.

Com `styled-components`, o estilo **é** o componente. `Botao` não é uma `<button>`
que recebe uma classe — `Botao` já É o botão pronto, com a lógica de cor embutida
nele. Por isso a prop `adicionado` entra direto dentro do template literal:
o CSS "enxerga" as props do React, coisa que um arquivo `.css` puro nunca conseguiria fazer.
