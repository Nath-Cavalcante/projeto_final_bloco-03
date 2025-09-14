import { deletarCategoria } from '../../../services/Service';

interface DeletarCategoriaProps {
  id: number;
  onSuccess: () => void;
}

function DeletarCategoria({ id, onSuccess }: DeletarCategoriaProps) {
  const handleDelete = async () => {
    if (window.confirm('Tem certeza de que deseja excluir esta categoria?')) {
      try {
        await deletarCategoria(id);
        alert('Categoria excluída com sucesso!');
        onSuccess();
      } catch (error) {
        console.error('Erro ao excluir a categoria:', error);
        alert('Erro ao excluir a categoria.');
      }
    }
  };

  return (
    <button
      onClick={handleDelete}
      className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
    >
      Deletar
    </button>
  );
}

export default DeletarCategoria;