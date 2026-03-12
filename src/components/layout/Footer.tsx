import { useNavigate } from 'react-router-dom';
import { BrandName } from '../common';

export const Footer = () => {
	const navigate = useNavigate();

	return (
		<footer id="contato" className="bg-impacta-dark-blue py-16 overflow-hidden">
			<div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center w-full">
				<button
					onClick={() => navigate('/')}
					className="inline-flex items-center justify-center mb-8"
					aria-label="Ir para a página inicial Impacta Brasil"
				>
					<BrandName className="text-white" />
				</button>
				<p className="leading-relaxed text-gray-200 mb-8">
					Conectamos sonhos para transformar realidades.
				</p>
				<div className="flex flex-wrap justify-center gap-6 text-sm mb-8">
					<button
						onClick={() => navigate('/projects')}
						className="text-gray-300 hover:text-white transition-colors"
					>
						Projetos
					</button>
					<button
						onClick={() => navigate('/companies')}
						className="text-gray-300 hover:text-white transition-colors"
					>
						Empresas
					</button>
					<button
						onClick={() => navigate('/login')}
						className="text-gray-300 hover:text-white transition-colors"
					>
						Login
					</button>
					<button
						onClick={() => navigate('/register/beneficiary')}
						className="text-gray-300 hover:text-white transition-colors"
					>
						Cadastro
					</button>
				</div>
				<p className="text-sm text-gray-300">&copy; 2024 Impacta Brasil. Todos os direitos reservados.</p>
			</div>
		</footer>
	);
};





