import { GithubLogo, LinkedinLogo } from '@phosphor-icons/react';

function Footer() {
  return (
    <div className="flex justify-center bg-green-700 text-white">
      <div className="container flex flex-col items-center py-4">
        <p className='text-xl font-bold'>Farmácia Nobre Vida | Generation Brasil</p>
        <p className='text-lg'>Redes sociais</p>
        <div className='flex gap-2 text-3xl'>
          <a href="www.linkedin.com/in/nathalia-cavalcante-r" target="_blank" rel="noopener noreferrer">
            <LinkedinLogo weight='bold' />
          </a>
          <a href="https://github.com/Nath-Cavalcante/projeto_final_bloco-03" target="_blank" rel="noopener noreferrer">
            <GithubLogo weight='bold' />
          </a>
        </div>
      </div>
    </div>
  );
}

export default Footer;