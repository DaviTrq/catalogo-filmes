import React from 'react';
import { Item } from '../types/Item';
import './ListaItens.css';

interface ListaItensProps {
  itens: Item[];
  onRemover: (id: number) => void;
}

const ListaItens: React.FC<ListaItensProps> = ({ itens, onRemover }) => {
  return (
    <div className="lista">
      {itens.length === 0 ? (
        <p className="vazio">Nenhum filme no catálogo</p>
      ) : (
        itens.map((item) => (
          <div key={item.id} className="item">
            <div className="info">
              <h3>{item.titulo}</h3>
              <span>{item.ano}</span>
            </div>
            <button onClick={() => onRemover(item.id)}>Remover</button>
          </div>
        ))
      )}
    </div>
  );
};

export default ListaItens;
