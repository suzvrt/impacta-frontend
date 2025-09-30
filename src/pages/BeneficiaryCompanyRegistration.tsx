import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BeneficiaryCompanyRegistrationForm } from '../components/forms/BeneficiaryCompanyRegistrationForm';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { messages } from '../i18n/messages';
import { designSystem } from '../styles/components';

export const BeneficiaryCompanyRegistration = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const navigate = useNavigate();

  // Animation effect
  React.useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const handleRegistrationSuccess = () => {
    setShowSuccessMessage(true);
  };

  const handleGoToLogin = () => {
    navigate('/login');
  };

  const handleGoBack = () => {
    navigate(-1);
  };

  if (showSuccessMessage) {
    return (
      <div className="bg-gradient-to-br from-primary-900/5 via-primary-500/3 to-primary-500/5 relative">
        {/* Background decorative elements */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 -right-32 w-96 h-96 bg-success-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
          <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-accent-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob" style={{animationDelay: '2s'}}></div>
          <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-primary-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob" style={{animationDelay: '4s'}}></div>
        </div>

        <div className="relative z-10 flex flex-col justify-center py-12 px-4 min-h-[80vh]">
          <div className="max-w-2xl mx-auto text-center">
            <Card className="p-8 md:p-12">
              {/* Success Icon */}
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-success-100 text-success-600 mb-6">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>

              <h1 className={`${designSystem.heading.h1} mb-4`}>
                {messages.auth.register.success.title}
              </h1>
              
              <p className={`${designSystem.heading.subtitle} mb-6`}>
                {messages.auth.register.success.subtitle}
              </p>

              <div className="bg-accent-50 rounded-xl p-6 mb-8">
                <p className="text-accent-800 leading-relaxed">
                  {messages.auth.register.success.description}
                </p>
              </div>

              <Button onClick={handleGoToLogin} className="w-full sm:w-auto">
                {messages.auth.register.success.loginButton}
              </Button>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-primary-900/5 via-primary-500/3 to-primary-500/5 relative">
      {/* Background decorative elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -right-32 w-96 h-96 bg-primary-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-accent-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-success-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob" style={{animationDelay: '4s'}}></div>
      </div>

      <div className="relative z-10 pt-6 sm:pt-10 pb-12 px-4">
        {/* Header */}
        <div className={`text-center mb-6 sm:mb-8 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="flex items-center justify-between mb-4 sm:mb-6 max-w-5xl mx-auto">
            {/* Back button */}
            <Button
              variant="outline"
              onClick={handleGoBack}
              className="flex items-center space-x-2 text-primary-600 hover:text-primary-700"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <span>Voltar</span>
            </Button>

            {/* Logo */}
            <a href="/" className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-brand-gradient shadow-brand hover:scale-105 transition-transform duration-200">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 2L3 7v11a1 1 0 001 1h12a1 1 0 001-1V7l-7-5zM6 18v-6h8v6H6z" clipRule="evenodd" />
              </svg>
            </a>

            {/* Spacer to center the logo */}
            <div className="w-24"></div>
          </div>
          
          <h1 className={`${designSystem.heading.h1} mb-2`}>
            {messages.auth.register.title}
          </h1>
          
          <p className={`${designSystem.heading.subtitle} max-w-2xl mx-auto`}>
            {messages.auth.register.subtitle}
          </p>
        </div>

        {/* Registration Form */}
        <div className={`w-full sm:max-w-5xl sm:mx-auto transition-all duration-1000 delay-300 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <BeneficiaryCompanyRegistrationForm onSuccess={handleRegistrationSuccess} />
        </div>

        {/* Login Link */}
        <div className={`text-center mt-6 sm:mt-8 transition-all duration-1000 delay-500 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <p className="text-secondary-700">
            {messages.auth.register.alreadyHaveAccount}{' '}
            <Link 
              to="/login" 
              className="text-primary-600 hover:text-primary-500 font-medium transition-colors duration-200"
            >
              {messages.auth.register.loginHere}
            </Link>
          </p>
        </div>

        {/* Features Section */}
        <div className={`mt-10 sm:mt-16 w-full sm:max-w-4xl sm:mx-auto transition-all duration-1000 delay-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="text-center mb-12">
            <h2 className="text-xl md:text-2xl font-medium text-primary-900 mb-2">
              {messages.auth.features.title}
            </h2>
            <p className="text-primary-700 leading-relaxed">
              {messages.auth.features.subtitle}
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <Card className="text-center group cursor-pointer p-6 hover:shadow-brand-lg transition-all duration-300">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-success-100 text-success-600 mb-4 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-primary-900 mb-2">
                {messages.auth.features.verifiedImpact.title}
              </h3>
              <p className="text-secondary-700 leading-relaxed text-sm">
                {messages.auth.features.verifiedImpact.description}
              </p>
            </Card>

            {/* Feature 2 */}
            <Card className="text-center group cursor-pointer p-6 hover:shadow-brand-lg transition-all duration-300">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-accent-100 text-accent-600 mb-4 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4z" />
                  <path fillRule="evenodd" d="M18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-primary-900 mb-2">
                {messages.auth.features.secureTransactions.title}
              </h3>
              <p className="text-secondary-700 leading-relaxed text-sm">
                {messages.auth.features.secureTransactions.description}
              </p>
            </Card>

            {/* Feature 3 */}
            <Card className="text-center group cursor-pointer p-6 hover:shadow-brand-lg transition-all duration-300">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary-100 text-primary-600 mb-4 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3 3a1 1 0 000 2v8a2 2 0 002 2h2.586l-1.293 1.293a1 1 0 101.414 1.414L10 15.414l2.293 2.293a1 1 0 001.414-1.414L12.414 15H15a2 2 0 002-2V5a1 1 0 100-2H3zm11.707 4.707a1 1 0 00-1.414-1.414L10 9.586 8.707 8.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-primary-900 mb-2">
                {messages.auth.features.transparentReporting.title}
              </h3>
              <p className="text-secondary-700 leading-relaxed text-sm">
                {messages.auth.features.transparentReporting.description}
              </p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}; 