import React, { useState, useEffect } from 'react';
import type Categoria from '../../../models/Categoria';
import { createCategoria, updateCategoria } from '../../../services/Service';

interface FormCategoriaProps {
  initialData?: Categoria;
  onSuccess: () => void;
}

function FormCategoria({ initialData, onSuccess }: FormCategoriaProps) {
  const [formData, setFormData] = useState<Categoria>(
    initialData || { id: 0, nome: '', descricao: '' }
  );

  useEffect(() => {
    setFormData(initialData || { id: 0, nome: '', descricao: '' });
  }, [initialData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (formData.id) {
        await updateCategoria(formData.id, formData);
        alert('Categoria atualizada com sucesso!');
      } else {
        const { id, ...newCategoria } = formData;
        await createCategoria(newCategoria);
        alert('Categoria cadastrada com sucesso!');
      }
      setFormData({ id: 0, nome: '', descricao: '' });
      onSuccess();
    } catch (error) {
      console.error('Erro ao salvar a categoria:', error);
      alert('Erro ao salvar a categoria.');
    }
  };

  return (
    <div className="container mx-auto">
      <h2 className="text-2xl font-bold mb-4">{formData.id ? 'Editar Categoria' : 'Cadastro'}</h2>
      <form onSubmit={handleSubmit} className="bg-white p-1 rounded-lg shadow-md">
        <div className="mb-4">
          <label htmlFor="nome" className="block text-gray-700 font-bold mb-2 text-2xl">Medicação</label>
          <input
            type="text"
            id="nome"
            name="nome"
            value={formData.nome}
            onChange={handleChange}
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            required
          />
        </div>
        <div className="mb-4">
          <label htmlFor="descricao" className="block text-gray-700 font-bold mb-2 text-2xl">Descrição</label>
          <textarea
            id="descricao"
            name="descricao"
            value={formData.descricao}
            onChange={handleChange}
            className="w-full px-3 py-1 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            required
          />
        </div>
        <button
          type="submit"
          className="bg-green-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-green-600 transition text-2xl"
        >
          {formData.id ? 'Salvar Edição' : 'Cadastrar'}
        </button>
      </form>
    </div>
  );
}

export default FormCategoria;