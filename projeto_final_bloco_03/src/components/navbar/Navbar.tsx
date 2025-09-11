import { Link } from "react-router-dom";

function Navbar() {
  return (
		<div className="w-full flex justify-center py-4 bg-green-900 text-white shadow-lg">
                <div className="container flex justify-between items-center text-lg">
                        <Link to="/" className="text-white hover:text-green-400 transition">
                            <h1 className="font-bold text-2xl">Farmácia Nobre Vida</h1>
                        </Link> 

                        <div className="flex-1 flex justify-center mt-2 md:mt-0">
                            <img src="https://images.vexels.com/media/users/3/208410/isolated/preview/255ad16140fefabeea1ac46cddb59cef-icone-do-carrinho-de-compras-de-farmacia.png" alt="Logo da Farmácia" className="h-10 w-auto"/>
                        </div>

                        <div className="flex gap-6">
                            <Link to="/categorias" className="hover:text-green-300 transition font-semibold">
                                Categorias
                            </Link>
                        </div>
                </div>
	    </div>
	);
}

export default Navbar