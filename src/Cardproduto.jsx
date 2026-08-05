import { useState } from "react";
import styled from "styled-components";

/*
  ============================================
  ESTILOS (CSS-in-JS com styled-components)
  ============================================
  Cada "styled.tag`...`" cria um COMPONENTE React novo,
  que já nasce com aquele CSS aplicado.
  É como se cada peça de Lego já viesse pintada de fábrica,
  em vez de você pintar depois com uma classe CSS externa.
*/

const Card = styled.div`
  width: 260px;
  padding: 20px;
  border-radius: 12px;
  background-color: #ffffff;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  font-family: "Segoe UI", sans-serif;
  text-align: center;
`;

const NomeProduto = styled.h2`
  font-size: 1.2rem;
  color: #212529;
  margin-bottom: 8px;
`;

const Preco = styled.p`
  font-size: 1.4rem;
  font-weight: bold;
  color: #343a40;
  margin-bottom: 16px;
`;

/*
  ESTILIZAÇÃO DINÂMICA
  ============================================
  Este botão recebe a prop "adicionado" (true/false)
  e muda de cor com base nela.

  Pense assim: a prop é o "argumento da função de estilo".
  O styled-components te dá acesso às props direto dentro
  do template literal, através de uma função:  ${(props) => ...}
*/
const Botao = styled.button`
  width: 100%;
  padding: 10px 16px;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  color: #ffffff;
  cursor: pointer;
  transition: background-color 0.2s ease;

  /* Aqui está a lógica condicional baseada na prop */
  background-color: ${(props) => (props.adicionado ? "#198754" : "#6c757d")};

  &:hover {
    opacity: 0.9;
  }
`;

/*
  ============================================
  COMPONENTE CardProduto
  ============================================
  Recebe "nome" e "preco" como props (dados estáticos vindos do pai)
  e controla o estado "adicionado" internamente com useState.
*/
function CardProduto({ nome, preco }) {
  const [adicionado, setAdicionado] = useState(false);

  function handleClick() {
    setAdicionado(!adicionado);
  }

  return (
    <Card>
      <NomeProduto>{nome}</NomeProduto>
      <Preco>R$ {preco.toFixed(2)}</Preco>
      <Botao adicionado={adicionado} onClick={handleClick}>
        {adicionado ? "Adicionado ✓" : "Adicionar ao carrinho"}
      </Botao>
    </Card>
  );
}

export default CardProduto;