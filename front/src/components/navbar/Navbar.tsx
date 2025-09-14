import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <div className='w-full bg-green-700 text-white
      flex justify-center py-4'>
      <div className='container flex justify-around items-center px-4'>
        <Link to='/home' className='text-3xl font-bold'> Farmácia </Link>
        <div className='flex items-center'>
          <img src="https://img.pikbest.com/png-images/20241109/greenleaf-pharmacy_11073881.png!f305cw" 
            className="w-20 h-15"/>
        </div>
        <div className='flex items-center'>
          <Link to='/categorias' className='hover:underline text-3xl font-bold'> Categorias </Link>
        </div>        
      </div>
    </div>
  );
}

export default Navbar;