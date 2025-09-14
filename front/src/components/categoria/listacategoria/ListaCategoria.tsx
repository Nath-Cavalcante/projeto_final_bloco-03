
import { useState, useEffect } from 'react';
import type Categoria from '../../../models/Categoria';
import { getCategorias } from '../../../services/Service';
import FormCategoria from '../formcategoria/FormCategoria';
import CardCategoria from '../cardcategoria/CardCategoria';

function ListaCategorias() {
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [categoriaSelecionada, setCategoriaSelecionada] = useState< Categoria | undefined >(undefined);

  async function fetchCategorias() {
    try {
      const response = await getCategorias();
      setCategorias(response);
    } catch (error) {
      console.error('Erro ao buscar categorias:', error);
    }
  }

  useEffect(() => {
    fetchCategorias();
  }, []);

  const handleFormSuccess = () => {
    fetchCategorias();
    setCategoriaSelecionada(undefined);
  };

  const handleEditClick = (categoria: Categoria) => {
    setCategoriaSelecionada(categoria);
  };

  return (
    <div className="container mx-auto p-4">
      <div className="mb-8">
        <FormCategoria onSuccess={handleFormSuccess} initialData={categoriaSelecionada} />
      </div>
      <hr className="my-8 border-gray-300" />
      <div className="mt-8">
        <h3 className="text-2xl font-semibold mb-4 text-gray-700">Categorias Cadastradas</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categorias.map((categoria) => (
            <CardCategoria key={categoria.id} categoria={categoria} onEdit={() => handleEditClick(categoria)} onSuccess={handleFormSuccess} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default ListaCategorias;