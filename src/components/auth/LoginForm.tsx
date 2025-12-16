import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button, Input, Alert, Card } from '../ui';
// import { ConsentModal } from '../modals/ConsentModal'; // TEMPORARILY DISABLED
import { authService, tokenManager } from '../../services/authApi';
import { messages } from '../../i18n/messages';
import { ROLE_CONFIGS, type LoginCredentials, type AuthError } from '../../interfaces/Auth';
// import { type ConsentStatus } from '../../interfaces/Auth'; // TEMPORARILY DISABLED
import { useAuth } from './AuthContext';

interface LoginFormProps {
  onSuccess?: () => void;
  redirectTo?: string;
}

export const LoginForm = ({ onSuccess, redirectTo }: LoginFormProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { checkAuth } = useAuth();
  
  // Form state
  const [formData, setFormData] = useState<LoginCredentials>({
    email: '',
    password: '',
    rememberMe: false
  });
  
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<AuthError | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  
  // Consent management state - TEMPORARILY DISABLED
  // const [showConsentModal, setShowConsentModal] = useState(false);
  // const [consentStatus, setConsentStatus] = useState<ConsentStatus | null>(null);
  // const [pendingRedirect, setPendingRedirect] = useState<string | null>(null);
  
  // Form validation
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  // Reset failed auth attempts when user navigates to login page
  useEffect(() => {
    tokenManager.clearFailedAuthAttempts();
  }, []);

  const validateForm = (): boolean => {
    const errors: Record<string, string> = {};
    
    if (!formData.email) {
      errors.email = messages.auth.login.validation.emailRequired;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = messages.auth.login.validation.emailInvalid;
    }
    
    if (!formData.password) {
      errors.password = messages.auth.login.validation.passwordRequired;
    } else if (formData.password.length < 6) {
      errors.password = messages.auth.login.validation.passwordTooShort;
    }
    
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleInputChange = (field: keyof LoginCredentials) => (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = field === 'rememberMe' ? e.target.checked : e.target.value;
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Clear field error when user starts typing
    if (fieldErrors[field]) {
      setFieldErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  // TEMPORARILY DISABLED - Consent completion handler
  // Uncomment to re-enable consent validation on login
  /*
  const handleConsentComplete = (updatedConsentStatus: ConsentStatus) => {
    setConsentStatus(updatedConsentStatus);
    setShowConsentModal(false);
    
    // Update stored consent status
    tokenManager.setConsentStatus(updatedConsentStatus);
    
    // If all consents are now valid, redirect to intended destination
    if (updatedConsentStatus.isValid && pendingRedirect) {
      navigate(pendingRedirect, { replace: true });
    } else if (!updatedConsentStatus.isValid) {
      // Still missing consents, show modal again
      setShowConsentModal(true);
    }
  };
  */

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
    console.log('🔐 Login attempt', { isIOS, email: formData.email });

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      console.log('🔐 Calling authService.login...', { isIOS });
      const response = await authService.login(formData);
      console.log('✅ Login successful', { isIOS, hasTokens: !!response.tokens });
      
      // Clear any failed auth attempts on successful login
      tokenManager.clearFailedAuthAttempts();
      
      // Update authentication state in context
      await checkAuth();
      
      // Success callback
      onSuccess?.();
      
      // Check consent status - TEMPORARILY DISABLED
      // Uncomment to re-enable consent validation on login
      /*
      if (response.consentStatus && !response.consentStatus.isValid) {
        // User has missing consents, show consent modal
        setConsentStatus(response.consentStatus);
        
        // Store the intended redirect path
        const targetPath = redirectTo || 
                          location.state?.from?.pathname || 
                          ROLE_CONFIGS[response.user.role].redirectPath;
        setPendingRedirect(targetPath);
        
        setShowConsentModal(true);
        setIsLoading(false);
        return;
      }
      */
      
      // Consent validation disabled - proceed with redirect
      const targetPath = redirectTo || 
                        location.state?.from?.pathname || 
                        ROLE_CONFIGS[response.user.role].redirectPath;
      
      navigate(targetPath, { replace: true });
      
    } catch (err) {
      console.error('Login error:', err);
      
      let errorMessage = messages.auth.login.loginFailed;
      
      if (err && typeof err === 'object' && 'response' in err) {
        const axiosError = err as { response?: { data?: { message?: string; error?: string } }; message?: string };
        if (axiosError.response?.data) {
          const responseData = axiosError.response.data;
          errorMessage = responseData.message || responseData.error || errorMessage;
        } else if (axiosError.message) {
          errorMessage = axiosError.message;
        }
      }
      
      setError({ message: errorMessage });
      
      // Record failed login attempt
      tokenManager.recordFailedAuthAttempt();
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Card variant="elevated" size="lg" className="w-full sm:max-w-md sm:mx-auto rounded-none sm:rounded-lg border-x-0 sm:border">
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-divino-500 flex items-center justify-center shadow-md">
            <span className="text-white font-bold text-lg">#</span>
          </div>
          <span className="text-xl font-bold text-divino-500">É Divino</span>
        </div>
        <div className="text-center mb-8">
          <h1 className="text-2xl md:text-3xl font-semibold text-navy mb-2 text-clip-safe">
            {messages.auth.login.title}
          </h1>
          <p className="text-navy/70 leading-relaxed text-clip-safe">
            {messages.auth.login.subtitle}
          </p>
        </div>

        {error && (
          <Alert variant="error" className="mb-6" onDismiss={() => setError(null)}>
            {error.message}
          </Alert>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Email Field */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-navy mb-2 text-clip-safe">
              {messages.auth.login.email}
            </label>
            <Input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleInputChange('email')}
              placeholder={messages.auth.login.emailPlaceholder}
              error={!!fieldErrors.email}
              autoComplete="email"
              leftIcon={
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </svg>
              }
            />
            {fieldErrors.email && (
              <p className="text-error-600 text-sm mt-2">{fieldErrors.email}</p>
            )}
          </div>

          {/* Password Field */}
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-navy mb-2 text-clip-safe">
              {messages.auth.login.password}
            </label>
            <Input
              id="password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              value={formData.password}
              onChange={handleInputChange('password')}
              placeholder={messages.auth.login.passwordPlaceholder}
              error={!!fieldErrors.password}
              autoComplete="current-password"
              leftIcon={
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                </svg>
              }
              rightIcon={
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-secondary-400 hover:text-secondary-600 transition-colors"
                >
                  {showPassword ? (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M3.707 2.293a1 1 0 00-1.414 1.414l14 14a1 1 0 001.414-1.414l-1.473-1.473A10.014 10.014 0 0019.542 10C18.268 5.943 14.478 3 10 3a9.958 9.958 0 00-4.512 1.074l-1.78-1.781zm4.261 4.26l1.514 1.515a2.003 2.003 0 012.45 2.45l1.514 1.514a4 4 0 00-5.478-5.478z" clipRule="evenodd" />
                      <path d="M12.454 16.697L9.75 13.992a4 4 0 01-3.742-3.741L2.335 6.578A9.98 9.98 0 00.458 10c1.274 4.057 5.065 7 9.542 7 .847 0 1.669-.105 2.454-.303z" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                      <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                    </svg>
                  )}
                </button>
              }
            />
            {fieldErrors.password && (
              <p className="text-error-600 text-sm mt-2">{fieldErrors.password}</p>
            )}
          </div>

          {/* Remember Me & Forgot Password */}
          <div className="flex items-center justify-between">
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={formData.rememberMe}
                onChange={handleInputChange('rememberMe')}
                className="rounded border-primary-300 text-primary-600 focus:ring-primary-500 focus:ring-offset-0"
              />
              <span className="ml-2 text-sm text-navy/70 text-clip-safe">
                {messages.auth.login.rememberMe}
              </span>
            </label>
            <button
              type="button"
              className="text-sm text-navy hover:text-navy/80 font-medium transition-colors text-clip-safe"
            >
              {messages.auth.login.forgotPassword}
            </button>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            variant="primary"
            size="large"
            disabled={isLoading}
            loading={isLoading}
            className="w-full"
          >
            {messages.auth.login.signIn}
          </Button>
        </form>

        {/* Additional Links */}
        <div className="mt-8 text-center">
          <p className="text-gray-600 text-clip-safe">
            {messages.auth.login.noAccount}{' '}
            <button className="text-navy hover:text-navy/80 font-medium transition-colors text-clip-safe">
              {messages.auth.login.createAccount}
            </button>
          </p>
        </div>
      </Card>

      {/* LGPD Consent Modal - TEMPORARILY DISABLED */}
      {/* Uncomment to re-enable consent modal on login */}
      {/*
      <ConsentModal
        isOpen={showConsentModal}
        missingConsents={consentStatus?.missingConsents || []}
        onConsentComplete={handleConsentComplete}
        onClose={() => {
          setShowConsentModal(false);
          // If user closes modal, logout and clear tokens
          tokenManager.removeTokens();
        }}
      />
      */}
    </>
  );
}; 