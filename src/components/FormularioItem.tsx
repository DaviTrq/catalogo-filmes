import React, { useState } from 'react';
import './FormularioItem.css';

interface FormularioItemProps {
  onAdicionar: (titulo: string, ano: number) => void;
}

const FormularioItem: React.FC<FormularioItemProps> = ({ onAdicionar }) => {
  const [titulo, setTitulo] = useState('');
  const [ano, setAno] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (titulo.trim() && ano) {
      onAdicionar(titulo, parseInt(ano));
      setTitulo('');
      setAno('');
    }
  };

  return (
    <form className="formulario" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Título do filme"
        value={titulo}
        onChange={(e) => setTitulo(e.target.value)}
        required
      />
      <input
        type="number"
        placeholder="Ano"
        value={ano}
        onChange={(e) => setAno(e.target.value)}
        required
      />
      <button type="submit">Adicionar</button>
    </form>
  );
};

export default FormularioItem;
