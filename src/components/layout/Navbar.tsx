import { Link, useNavigate } from "react-router-dom";
import { messages } from "../../i18n/messages";
import { useState, useEffect } from "react";
import { ROLE_CONFIGS } from "../../interfaces/Auth";
import { useModerationStats } from "../../hooks/useModerationStats";
import { designSystem, mobileStyles } from "../../styles/components";
import { PreloadWrapper } from "../common/PreloadWrapper";
import { useAuth } from "../auth";

export const Navbar = ({ useLightOnTransparent = false }: { useLightOnTransparent?: boolean }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { stats } = useModerationStats();
  const { user, isAuthenticated, logout } = useAuth();

  // Check auth when window regains focus (in case user logged out in another tab)
  useEffect(() => {
    const handleFocus = () => {
      // The AuthContext will handle the authentication check
    };
    window.addEventListener('focus', handleFocus);
    return () => window.removeEventListener('focus', handleFocus);
  }, []);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const prefersLight = useLightOnTransparent && !isScrolled;
  const navTextBase = prefersLight ? 'text-white/90 hover:text-white' : 'text-gray-600 hover:text-navy';
  const brandTextClass = prefersLight ? 'text-white' : 'text-navy';
  const dividerColor = prefersLight ? 'bg-white/30' : 'bg-gray-200';
  const profileHoverBg = prefersLight ? 'hover:bg-white/10' : 'hover:bg-gray-100';
  const profileNameText = prefersLight ? 'text-white' : 'text-gray-900';
  const profileRoleText = prefersLight ? 'text-white/70' : 'text-gray-500';
  const profileChevronText = prefersLight ? 'text-white/80' : 'text-gray-400';

  // Close menus when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;

      // Close mobile menu if clicking outside
      if (isMenuOpen) {
        const mobileMenu = document.querySelector('[data-mobile-menu]');
        const menuButton = document.getElementById('menu-button');

        if (mobileMenu && menuButton &&
          !mobileMenu.contains(target) &&
          !menuButton.contains(target)) {
          setIsMenuOpen(false);
        }
      }

      // Close profile menu if clicking outside
      if (isProfileMenuOpen) {
        const profileMenu = document.getElementById('profile-menu');
        const profileButton = document.getElementById('profile-button');

        if (profileMenu && profileButton &&
          !profileMenu.contains(target) &&
          !profileButton.contains(target)) {
          setIsProfileMenuOpen(false);
        }
      }
    };

    if (isMenuOpen || isProfileMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isMenuOpen, isProfileMenuOpen]);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    // Cleanup: restore scroll when component unmounts
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  const handleLogout = async () => {
    try {
      // Close menus immediately for better UX
      setIsMenuOpen(false);
      setIsProfileMenuOpen(false);

      // Call logout - this will handle the redirect internally
      await logout();
    } catch (error) {
      console.error('Logout failed:', error);
      // If logout fails, still navigate to login
      navigate('/login');
    }
  };

  const getRoleDisplayName = (role: string) => {
    return ROLE_CONFIGS[role as keyof typeof ROLE_CONFIGS]?.name || role;
  };

  const getUserInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  const renderModerationBadge = (count: number) => {
    if (count === 0) return null;
    return (
      <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
        {count > 99 ? '99+' : count}
      </span>
    );
  };

  return (
    <>
      <nav className={`fixed w-full top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-lg shadow-sm' : 'bg-transparent'
        }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center">
              <a
                href="/"
                className="flex items-center gap-1.5 sm:gap-2"
                onClick={() => setIsMenuOpen(false)}
              >
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-navy flex items-center justify-center shadow-lg">
                  <span className="text-white font-bold text-lg sm:text-xl">#</span>
                </div>
                <span className={`text-lg sm:text-xl font-bold ${brandTextClass}`}>
                  {messages.app.nameWithHash}
                </span>
              </a>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden sm:flex items-center gap-8">
              <PreloadWrapper preloadComponents={['ProjectsMarketplace', 'ProjectDetails']}>
                <Link
                  to="/projects"
                  className={`${navTextBase} font-medium transition-colors ${designSystem.microInteractions.textHighlight} ${designSystem.microInteractions.textUnderline} ${designSystem.touchOptimization.touchMinimum} rounded-md px-2 py-1`}
                >
                  {messages.navbar.projects}
                </Link>
              </PreloadWrapper>

              <PreloadWrapper preloadComponents={['CompanyProfile']}>
                <Link
                  to="/companies"
                  className={`${navTextBase} font-medium transition-colors ${designSystem.microInteractions.textHighlight} ${designSystem.microInteractions.textUnderline} ${designSystem.touchOptimization.touchMinimum} rounded-md px-2 py-1`}
                >
                  Empresas
                </Link>
              </PreloadWrapper>

              {isAuthenticated && user ? (
                <>
                  {/* Role-specific navigation */}
                  {user.role === 'company' && (
                    <PreloadWrapper preloadComponents={['BeneficiaryCompanyDashboard', 'ProjectRegistration']}>
                      <Link
                        to="/beneficiary/dashboard"
                        className={`${navTextBase} font-medium transition-colors ${designSystem.microInteractions.textHighlight} ${designSystem.microInteractions.textUnderline} ${designSystem.touchOptimization.touchMinimum} rounded-md px-2 py-1`}
                      >
                        {messages.navbar.beneficiaryCompany}
                      </Link>
                    </PreloadWrapper>
                  )}

                  {user.role === 'investor_company' && (
                    <PreloadWrapper preloadComponents={['InvestorDashboard', 'ProjectsMarketplace']}>
                      <Link
                        to="/investor/dashboard"
                        className={`${navTextBase} font-medium transition-colors ${designSystem.microInteractions.textHighlight} ${designSystem.microInteractions.textUnderline} ${designSystem.touchOptimization.touchMinimum} rounded-md px-2 py-1`}
                      >
                        {messages.navbar.investorCompany}
                      </Link>
                    </PreloadWrapper>
                  )}

                  {(user.role === 'admin' || user.role === 'super_admin') && (
                    <>
                      <PreloadWrapper preloadComponents={['AdminDashboard']}>
                        <Link
                          to="/admin/dashboard"
                          className={`${navTextBase} font-medium transition-colors ${designSystem.microInteractions.textHighlight} ${designSystem.microInteractions.textUnderline} ${designSystem.touchOptimization.touchMinimum} rounded-md px-2 py-1`}
                        >
                          Admin
                        </Link>
                      </PreloadWrapper>
                      <PreloadWrapper preloadComponents={['ModerationDashboard', 'ModerationQueue', 'ProjectReview']}>
                        <Link
                          to="/moderation"
                          className={`${designSystem.touchOptimization.buttonTouchMedium} bg-orange-500 hover:bg-orange-600 text-white rounded-lg font-medium transition-all duration-200 ${designSystem.microInteractions.buttonHover} ${designSystem.microInteractions.buttonClick} ${designSystem.microInteractions.buttonGlow} flex items-center gap-2 relative`}
                        >
                          <svg className={`w-4 h-4 ${designSystem.microInteractions.iconScale}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          Moderação
                          {stats && renderModerationBadge(stats.totalInQueue)}
                        </Link>
                      </PreloadWrapper>
                    </>
                  )}

                  {/* Create Project Button for companies */}
                  {user.role === 'company' && (
                    <PreloadWrapper preloadComponents={['ProjectRegistration', 'DocumentStep', 'ImageUploadStep']}>
                      <Link
                        to="/project-registration"
                        className={`${designSystem.touchOptimization.buttonTouchMedium} bg-navy text-white rounded-xl font-medium hover:bg-navy-dark hover:shadow-lg transition-all duration-200 ${designSystem.microInteractions.buttonHover} ${designSystem.microInteractions.buttonClick} ${designSystem.microInteractions.buttonGlow} ${designSystem.microInteractions.focusVisible}`}
                      >
                        {messages.navbar.startProject}
                      </Link>
                    </PreloadWrapper>
                  )}

                  <div className={`h-4 w-px ${dividerColor}`} />

                  {/* User Profile Dropdown */}
                  <div className="relative">
                    <button
                      id="profile-button"
                      onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                      className={`flex items-center gap-3 ${designSystem.touchOptimization.buttonTouchMedium} rounded-lg ${profileHoverBg} transition-colors ${designSystem.microInteractions.buttonHover} ${designSystem.microInteractions.buttonClick} ${designSystem.microInteractions.focusVisible}`}
                    >
                      <div className={`w-8 h-8 rounded-full bg-navy flex items-center justify-center text-white font-medium text-sm ${designSystem.microInteractions.iconScale}`}>
                        {user.profileImage ? (
                          <img
                            src={user.profileImage}
                            alt={user.name}
                            className="w-8 h-8 rounded-full object-cover"
                          />
                        ) : (
                          getUserInitials(user.name)
                        )}
                      </div>
                      <div className="text-left">
                        <div className={`text-sm font-medium ${profileNameText}`}>{user.name}</div>
                        <div className={`text-xs ${profileRoleText}`}>{getRoleDisplayName(user.role)}</div>
                      </div>
                      <svg className={`w-4 h-4 ${profileChevronText} ${designSystem.microInteractions.iconRotate}`} fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </button>

                    {/* Profile Dropdown Menu */}
                    {isProfileMenuOpen && (
                      <div
                        id="profile-menu"
                        className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg ring-1 ring-black ring-opacity-5 divide-y divide-gray-100 z-[55]"
                      >
                        <div className="px-4 py-3">
                          <p className="text-sm font-medium text-gray-900 truncate">{user.name}</p>
                          <p className="text-sm text-gray-500 truncate break-all">{user.email}</p>
                          <p className="text-xs text-gray-400 mt-1">{getRoleDisplayName(user.role)}</p>
                        </div>
                        <div className="py-1">
                          <Link
                            to="/profile"
                            className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                            onClick={() => setIsProfileMenuOpen(false)}
                          >
                            Perfil
                          </Link>
                          <Link
                            to="/settings"
                            className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                            onClick={() => setIsProfileMenuOpen(false)}
                          >
                            Configurações
                          </Link>
                          {(user.role === 'admin' || user.role === 'super_admin') && (
                            <Link
                              to="/moderation"
                              className="block px-4 py-2 text-sm text-orange-600 hover:bg-orange-50 font-medium flex items-center gap-2 justify-between"
                              onClick={() => setIsProfileMenuOpen(false)}
                            >
                              <div className="flex items-center gap-2">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                Painel de Moderação
                              </div>
                              {stats && stats.totalInQueue > 0 && (
                                <span className="bg-red-500 text-white text-xs rounded-full px-2 py-1 font-bold">
                                  {stats.totalInQueue > 99 ? '99+' : stats.totalInQueue}
                                </span>
                              )}
                            </Link>
                          )}
                        </div>
                        <div className="py-1">
                          <button
                            onClick={handleLogout}
                            className="block w-full text-left px-4 py-2 text-sm text-red-700 hover:bg-red-50"
                          >
                            Sair
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </>
              ) : (
                <>
                  <div><Link
                    to="/about"
                    className={`${navTextBase} font-medium transition-colors ${designSystem.microInteractions.textHighlight} ${designSystem.microInteractions.textUnderline} ${designSystem.touchOptimization.touchMinimum} rounded-md px-2 py-1`}
                  >
                    Quem Somos
                  </Link></div>
                  <div><Link
                    to="/login"
                    className={`${navTextBase} font-medium transition-colors ${designSystem.microInteractions.textHighlight} ${designSystem.microInteractions.textUnderline} ${designSystem.touchOptimization.touchMinimum} rounded-md px-2 py-1`}
                  >
                    {messages.navbar.login}
                  </Link></div>
                  <div className={`h-4 w-px ${dividerColor}`} />
                  <Link
                    to="/register"
                    className="px-5 py-2.5 bg-navy text-white rounded-xl font-medium hover:bg-navy-dark hover:shadow-lg transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-navy/50 focus:ring-offset-2"
                  >
                    Cadastrar Organização
                  </Link>
                </>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              id="menu-button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`sm:hidden ${designSystem.touchOptimization.buttonTouchMedium} ${designSystem.microInteractions.buttonHover} ${designSystem.microInteractions.buttonClick} ${designSystem.microInteractions.focusVisible} rounded-lg`}
              style={mobileStyles.noTapHighlight}
              aria-label="Toggle menu"
            >
              <div className="w-6 h-6 relative flex items-center justify-center">
                {/* Top line */}
                <div
                  className={`absolute w-5 h-0.5 bg-navy transition-all duration-300 ease-in-out transform ${isMenuOpen ? 'rotate-45 translate-y-0' : '-translate-y-1.5'
                    }`}
                />
                {/* Middle line */}
                <div
                  className={`absolute w-5 h-0.5 bg-navy transition-all duration-300 ease-in-out ${isMenuOpen ? 'opacity-0 scale-0' : 'opacity-100 scale-100'
                    }`}
                />
                {/* Bottom line */}
                <div
                  className={`absolute w-5 h-0.5 bg-navy transition-all duration-300 ease-in-out transform ${isMenuOpen ? '-rotate-45 translate-y-0' : 'translate-y-1.5'
                    }`}
                />
              </div>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-gray-800/50 backdrop-blur-sm transition-opacity duration-500 ease-out sm:hidden z-[60] ${isMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
        onClick={() => setIsMenuOpen(false)}
      />

      {/* Mobile Menu */}
      <div
        data-mobile-menu
        className={`fixed inset-y-0 right-0 w-80 max-w-[80vw] bg-white shadow-xl sm:hidden z-[60] transform transition-transform duration-300 ease-in-out ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
      >
        <div className="h-full overflow-y-auto">
          {/* Mobile Menu Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-navy flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg">#</span>
              </div>
              <span className="text-lg font-bold text-navy">
                {messages.app.nameWithHash}
              </span>
            </div>
            <button
              onClick={() => setIsMenuOpen(false)}
              className={`${designSystem.touchOptimization.buttonTouchMedium} rounded-lg hover:bg-gray-100 transition-colors ${designSystem.microInteractions.buttonHover} ${designSystem.microInteractions.buttonClick} ${designSystem.microInteractions.focusVisible}`}
              aria-label="Close menu"
            >
              <svg className={`w-6 h-6 text-gray-600 ${designSystem.microInteractions.iconScale}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="px-6 py-8 space-y-6">
            {isAuthenticated && user && (
              <>
                {/* Mobile User Profile */}
                <div className="flex items-center gap-3 pb-6 border-b border-gray-100">
                  <div className="w-10 h-10 rounded-full bg-navy flex items-center justify-center text-white font-medium">
                    {user.profileImage ? (
                      <img
                        src={user.profileImage}
                        alt={user.name}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                    ) : (
                      getUserInitials(user.name)
                    )}
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">{user.name}</div>
                    <div className="text-sm text-gray-500">{getRoleDisplayName(user.role)}</div>
                  </div>
                </div>
              </>
            )}

            {isAuthenticated && user && (
              <Link
                to="/projects"
                className={`block text-lg text-gray-600 hover:text-navy font-medium transition-colors ${designSystem.touchOptimization.touchLarge} ${designSystem.microInteractions.textHighlight} ${designSystem.microInteractions.listItemHover} rounded-lg px-3 py-2`}
                onClick={() => setIsMenuOpen(false)}
              >
                {messages.navbar.projects}
              </Link>
            )}

            {isAuthenticated && user ? (
              <>
                {/* Role-specific mobile navigation */}
                {user.role === 'company' && (
                  <Link
                    to="/beneficiary/dashboard"
                    className={`block text-lg text-gray-600 hover:text-navy font-medium transition-colors ${designSystem.touchOptimization.touchLarge} ${designSystem.microInteractions.textHighlight} ${designSystem.microInteractions.listItemHover} rounded-lg px-3 py-2`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {messages.navbar.beneficiaryCompany}
                  </Link>
                )}

                {user.role === 'investor_company' && (
                  <Link
                    to="/investor/dashboard"
                    className={`block text-lg text-gray-600 hover:text-navy font-medium transition-colors ${designSystem.touchOptimization.touchLarge} ${designSystem.microInteractions.textHighlight} ${designSystem.microInteractions.listItemHover} rounded-lg px-3 py-2`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {messages.navbar.investorCompany}
                  </Link>
                )}

                {(user.role === 'admin' || user.role === 'super_admin') && (
                  <>
                    <Link
                      to="/admin/dashboard"
                      className={`block text-lg text-gray-600 hover:text-navy font-medium transition-colors ${designSystem.touchOptimization.touchLarge} ${designSystem.microInteractions.textHighlight} ${designSystem.microInteractions.listItemHover} rounded-lg px-3 py-2`}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Admin
                    </Link>
                    <Link
                      to="/moderation"
                      className={`block w-full text-center ${designSystem.touchOptimization.buttonTouchLarge} bg-orange-500 hover:bg-orange-600 text-white rounded-xl font-medium transition-all duration-200 ${designSystem.microInteractions.buttonHover} ${designSystem.microInteractions.buttonClick} ${designSystem.microInteractions.buttonGlow} ${designSystem.microInteractions.focusVisible} mb-4 flex items-center justify-center gap-2 relative`}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <svg className={`w-5 h-5 ${designSystem.microInteractions.iconScale}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Painel de Moderação
                      {stats && stats.totalInQueue > 0 && (
                        <span className="ml-2 bg-red-500 text-white text-xs rounded-full px-2 py-1 font-bold">
                          {stats.totalInQueue > 99 ? '99+' : stats.totalInQueue}
                        </span>
                      )}
                    </Link>
                  </>
                )}

                <Link
                  to="/profile"
                  className={`block text-lg text-gray-600 hover:text-navy font-medium transition-colors ${designSystem.touchOptimization.touchLarge} ${designSystem.microInteractions.textHighlight} ${designSystem.microInteractions.listItemHover} rounded-lg px-3 py-2`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  Perfil
                </Link>

                <Link
                  to="/settings"
                  className={`block text-lg text-gray-600 hover:text-navy font-medium transition-colors ${designSystem.touchOptimization.touchLarge} ${designSystem.microInteractions.textHighlight} ${designSystem.microInteractions.listItemHover} rounded-lg px-3 py-2`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  Configurações
                </Link>

                <div className="h-px bg-gray-100 my-6" />

                {user.role === 'company' && (
                  <Link
                    to="/project-registration"
                    className={`block w-full text-center ${designSystem.touchOptimization.buttonTouchLarge} bg-brand-gradient text-white rounded-xl font-medium hover:shadow-brand-lg transition-all duration-200 ${designSystem.microInteractions.buttonHover} ${designSystem.microInteractions.buttonClick} ${designSystem.microInteractions.buttonGlow} ${designSystem.microInteractions.focusVisible} mb-4`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {messages.navbar.startProject}
                  </Link>
                )}

                <button
                  onClick={handleLogout}
                  className={`block w-full text-center ${designSystem.touchOptimization.buttonTouchLarge} rounded-xl bg-red-50 text-red-700 font-medium hover:bg-red-100 transition-all duration-200 ${designSystem.microInteractions.buttonHover} ${designSystem.microInteractions.buttonClick} ${designSystem.microInteractions.focusVisible}`}
                >
                  Sair
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/about"
                  className={`block text-lg text-gray-600 hover:text-navy font-medium transition-colors ${designSystem.touchOptimization.touchLarge} ${designSystem.microInteractions.textHighlight} ${designSystem.microInteractions.listItemHover} rounded-lg px-3 py-2`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  Quem Somos
                </Link>
                <Link
                  to="/login"
                  className={`block text-lg text-gray-600 hover:text-navy font-medium transition-colors ${designSystem.touchOptimization.touchLarge} ${designSystem.microInteractions.textHighlight} ${designSystem.microInteractions.listItemHover} rounded-lg px-3 py-2`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {messages.navbar.login}
                </Link>
                <div className="h-px bg-gray-100 my-6" />
                <Link
                  to="/register"
                  className={`block w-full text-center ${designSystem.touchOptimization.buttonTouchLarge} bg-navy text-white rounded-xl font-medium hover:bg-navy-dark hover:shadow-lg transition-all duration-200 ${designSystem.microInteractions.buttonHover} ${designSystem.microInteractions.buttonClick} ${designSystem.microInteractions.buttonGlow} ${designSystem.microInteractions.focusVisible} mb-4`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  Cadastrar Organização
                </Link>
                <Link
                  to="/register/investor"
                  className={`block w-full text-center ${designSystem.touchOptimization.buttonTouchLarge} bg-transparent border-2 border-navy text-navy rounded-xl font-medium hover:bg-navy hover:text-white transition-all duration-200 ${designSystem.microInteractions.buttonHover} ${designSystem.microInteractions.buttonClick} ${designSystem.microInteractions.focusVisible}`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  Cadastrar Investidor
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}; 