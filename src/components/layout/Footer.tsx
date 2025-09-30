import { useNavigate } from 'react-router-dom';

export const Footer = () => {
	const navigate = useNavigate();

	return (
		<footer id="contato" className="bg-divino-blue py-16 overflow-hidden min-h-[280px] flex flex-col justify-center transition-all duration-200 ease-out">
			<div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center w-full">
				<button onClick={() => navigate('/')} className="inline-flex items-center space-x-3 justify-center mb-8">
					<div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
						<span className="text-divino-blue text-2xl font-bold">#</span>
					</div>
					<span className="text-white text-xl font-bold tracking-tight">#édivino</span>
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
				<p className="text-sm text-gray-300">&copy; 2024 É Divino. Todos os direitos reservados.</p>
			</div>
		</footer>
	);
};





