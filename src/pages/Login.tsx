import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LoginForm } from '../components/auth/LoginForm';
import { messages } from '../i18n/messages';
import { designSystem } from '../styles/components';
import { Button } from '../components/ui/Button';

export const Login = () => {
  const [isVisible, setIsVisible] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Just make the component visible with animation
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  const handleLoginSuccess = () => {
    console.log('Login successful');
  };

  const handleGoBack = () => {
    navigate(-1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-navy/5 via-navy/3 to-navy/5 relative">
      {/* Background decorative elements - Fixed positioning */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -right-32 w-96 h-96 bg-navy/10 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-navy/5 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob" style={{animationDelay: '4s'}}></div>
      </div>

      <div className="relative z-10 flex flex-col justify-center py-12 sm:px-6 lg:px-8 min-h-screen">
        {/* Navigation Header */}
        <div className={`flex items-center justify-between mb-8 max-w-md mx-auto w-full px-6 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          {/* Back button */}
          <Button
            variant="ghost"
            onClick={handleGoBack}
            className="flex items-center space-x-2 text-navy/70 hover:text-navy p-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span className="text-sm">Voltar</span>
          </Button>

          {/* Logo/Home link */}
          <Link 
            to="/" 
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <div className="w-8 h-8 rounded-xl bg-navy flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-lg">#</span>
            </div>
            <span className="text-lg font-bold text-navy">
              É Divino
            </span>
          </Link>

          {/* Spacer to center the logo */}
          <div className="w-16"></div>
        </div>

        {/* Header */}
        <div className={`sm:mx-auto sm:w-full sm:max-w-md text-center mb-8 transition-all duration-1000 delay-300 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <h1 className={`${designSystem.heading.hero} mb-4 leading-tight`} style={{ lineHeight: '1.1' }}>
            É Divino
          </h1>
          <p className={`${designSystem.heading.subtitle} max-w-sm mx-auto leading-relaxed`} style={{ lineHeight: '1.5' }}>
            Plataforma de investimento de impacto conectando investidores a projetos sustentáveis
          </p>
        </div>

        {/* Login Form */}
        <div className={`sm:mx-auto sm:w-full sm:max-w-md px-6 transition-all duration-1000 delay-500 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <LoginForm onSuccess={handleLoginSuccess} />
        </div>

        {/* Features Section */}
        <div className={`mt-16 max-w-4xl mx-auto px-6 transition-all duration-1000 delay-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="text-center mb-12">
            <h2 className={`${designSystem.heading.h2} mb-2`} style={{ lineHeight: '1.3' }}>
              {messages.auth.features.title}
            </h2>
            <p className={`${designSystem.heading.body} leading-relaxed`} style={{ lineHeight: '1.6' }}>
              {messages.auth.features.subtitle}
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="text-center group cursor-pointer">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-green-100 text-green-600 mb-4 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className={`${designSystem.heading.h4} mb-2`} style={{ lineHeight: '1.4' }}>
                {messages.auth.features.verifiedImpact.title}
              </h3>
              <p className={`${designSystem.heading.body} text-sm leading-relaxed`} style={{ lineHeight: '1.6' }}>
                {messages.auth.features.verifiedImpact.description}
              </p>
            </div>

            {/* Feature 2 */}
            <div className="text-center group cursor-pointer">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-blue-100 text-blue-600 mb-4 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4z" />
                  <path fillRule="evenodd" d="M18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className={`${designSystem.heading.h4} mb-2`} style={{ lineHeight: '1.4' }}>
                {messages.auth.features.secureTransactions.title}
              </h3>
              <p className={`${designSystem.heading.body} text-sm leading-relaxed`} style={{ lineHeight: '1.6' }}>
                {messages.auth.features.secureTransactions.description}
              </p>
            </div>

            {/* Feature 3 */}
            <div className="text-center group cursor-pointer">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-navy/10 text-navy mb-4 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3 3a1 1 0 000 2v8a2 2 0 002 2h2.586l-1.293 1.293a1 1 0 101.414 1.414L10 15.414l2.293 2.293a1 1 0 001.414-1.414L12.414 15H15a2 2 0 002-2V5a1 1 0 100-2H3zm11.707 4.707a1 1 0 00-1.414-1.414L10 9.586 8.707 8.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className={`${designSystem.heading.h4} mb-2`} style={{ lineHeight: '1.4' }}>
                {messages.auth.features.transparentReporting.title}
              </h3>
              <p className={`${designSystem.heading.body} text-sm leading-relaxed`} style={{ lineHeight: '1.6' }}>
                {messages.auth.features.transparentReporting.description}
              </p>
            </div>
          </div>
        </div>

        {/* Additional Navigation Links */}
        <div className={`mt-12 text-center max-w-md mx-auto px-6 transition-all duration-1000 delay-900 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="flex justify-center space-x-6 text-sm">
            <Link 
              to="/projects" 
              className="text-navy/70 hover:text-navy transition-colors"
            >
              Explorar Projetos
            </Link>
            <Link 
              to="/companies" 
              className="text-navy/70 hover:text-navy transition-colors"
            >
              Empresas
            </Link>
            <Link 
              to="/auth/register/beneficiary" 
              className="text-navy/70 hover:text-navy transition-colors"
            >
              Cadastrar Empresa
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}; 