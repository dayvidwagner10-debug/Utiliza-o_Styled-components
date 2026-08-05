import styled from "styled-components";
import CardProduto from "./CardProduto";

// Estilo do container da página, também isolado por componente
const Container = styled.div`
  display: flex;
  gap: 24px;
  justify-content: center;
  padding: 40px;
  background-color: #f8f9fa;
  min-height: 100vh;
`;

const produtos = [
  { id: 1, nome: "Tênis Runner Pro", preco: 299.9 },
  { id: 2, nome: "Mochila Urban", preco: 189.5 },
  { id: 3, nome: "Garrafa Térmica", preco: 79.9 },
];

function App() {
  return (
    <Container>
      {produtos.map((produto) => (
        <CardProduto key={produto.id} nome={produto.nome} preco={produto.preco} />
      ))}
    </Container>
  );
}

export default App;