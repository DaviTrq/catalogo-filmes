import React, { useState } from 'react';
import FormularioItem from './components/FormularioItem';
import ListaItens from './components/ListaItens';
import { Item } from './types/Item';
import './App.css';

const App: React.FC = () => {
  const [itens, setItens] = useState<Item[]>([]);
  const [proximoId, setProximoId] = useState(1);

  const adicionarItem = (titulo: string, ano: number) => {
    const novoItem: Item = {
      id: proximoId,
      titulo,
      ano
    };
    setItens([...itens, novoItem]);
    setProximoId(proximoId + 1);
  };

  const removerItem = (id: number) => {
    setItens(itens.filter(item => item.id !== id));
  };

  return (
    <div className="container">
      <header>
        <h1>Catálogo de Filmes</h1>
      </header>
      <main>
        <FormularioItem onAdicionar={adicionarItem} />
        <ListaItens itens={itens} onRemover={removerItem} />
      </main>
    </div>
  );
};

export default App;
