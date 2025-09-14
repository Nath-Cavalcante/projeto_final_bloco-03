import type Categoria from '../../../models/Categoria';
import DeletarCategoria from '../deletarcategoria/DeletarCategoria';

interface CardCategoriaProps {
  categoria: Categoria;
  onEdit: () => void;
  onSuccess: () => void;
}

function CardCategoria({ categoria, onEdit, onSuccess }: CardCategoriaProps) {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md border border-gray-200">
      <h3 className="text-lg font-bold text-gray-800">{categoria.nome}</h3>
      <p className="text-gray-600 mt-2">{categoria.descricao}</p>
      <div className="mt-4 flex gap-2">
        <button
          onClick={onEdit}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
        >
          Editar
        </button>
        <DeletarCategoria id={categoria.id} onSuccess={onSuccess} />
      </div>
    </div>
  );
}

export default CardCategoria;