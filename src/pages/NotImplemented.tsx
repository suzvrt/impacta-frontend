import { Link } from 'react-router-dom';
import { PageLayout } from '../components/ui/PageLayout';

export const NotImplemented = () => {
  return (
    <PageLayout title="Página em Desenvolvimento">
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center space-y-6 max-w-md mx-auto">
          {/* Icon */}
          <div className="w-24 h-24 mx-auto bg-gray-100 rounded-full flex items-center justify-center">
            <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
            </svg>
          </div>
          
          {/* Main Message */}
          <div className="space-y-3">
            <h1 className="text-2xl font-bold text-gray-900">
              Ops, isso ainda não foi implementado
            </h1>
            <p className="text-gray-600 leading-relaxed">
              Esta funcionalidade está em desenvolvimento e será disponibilizada em breve. 
              Nossa equipe está trabalhando para trazer novidades incríveis!
            </p>
          </div>
          
          {/* Action Buttons */}
          <div className="space-y-4">
            <a
              href="/"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-brand-gradient text-white rounded-xl font-medium hover:shadow-brand-lg transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
            >
              <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              Voltar ao Início
            </a>
            
            <div className="flex justify-center gap-4">
              <Link
                to="/projects"
                className="px-4 py-2 text-gray-600 hover:text-blue-600 font-medium transition-colors"
              >
                Ver Projetos
              </Link>
              <Link
                to="/companies"
                className="px-4 py-2 text-gray-600 hover:text-blue-600 font-medium transition-colors"
              >
                Ver Empresas
              </Link>
            </div>
          </div>
          
          {/* Additional Info */}
          <div className="pt-6 border-t border-gray-100">
            <p className="text-sm text-gray-500">
              Tem alguma sugestão ou encontrou um problema? 
              <a href="/" className="text-blue-600 hover:text-blue-700 font-medium ml-1">
                Entre em contato conosco
              </a>
            </p>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}; 