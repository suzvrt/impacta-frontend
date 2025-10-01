import { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout';
import { LoadingSpinner, RouteTransition } from './components/common';
import { ProtectedRoute, GuestOnlyRoute, PublicRoute, SessionTimeoutProvider, AuthProvider, AdminOnlyRoute } from './components/auth';
import { ToastProvider } from './components/ui/ToastProvider';
import { Login } from './pages/Login';
import { InvestorCompanyRegistration } from './pages/InvestorCompanyRegistration';
import { BeneficiaryCompanyRegistration } from './pages/BeneficiaryCompanyRegistration';
import { RegistrationTypeSelection } from './pages/RegistrationTypeSelection';
import { ProjectRegistrationSuccess } from './pages/ProjectRegistrationSuccess';
import { ProjectReview } from './pages/ProjectReview';
import { ModerationDashboard } from './pages/ModerationDashboard';
import { AdminDashboard } from './pages/AdminDashboard';
import { ModerationQueue } from './pages/ModerationQueue';
import { Profile } from './pages/Profile';
import { Settings } from './pages/Settings';
import { NotImplemented } from './pages/NotImplemented';
import Maintenance from './pages/Maintenance';

// Lazy load heavy components
const ProjectRegistration = lazy(() => import('./pages/ProjectRegistration'));
const Landing = lazy(() => import('./pages/Landing').then(m => ({ default: m.Landing })));
const MyDrafts = lazy(() => import('./pages/MyDrafts'));
const ProjectDetails = lazy(() => import('./pages/ProjectDetails').then(m => ({ default: m.ProjectDetails })));
const ProjectsMarketplace = lazy(() => import('./pages/ProjectsMarketplace').then(m => ({ default: m.ProjectsMarketplace })));
const CompaniesDirectory = lazy(() => import('./pages/CompaniesDirectory').then(m => ({ default: m.CompaniesDirectory })));
const InvestorDashboard = lazy(() => import('./pages/InvestorDashboard').then(m => ({ default: m.InvestorDashboard })));
const BeneficiaryCompanyDashboard = lazy(() => import('./pages/BeneficiaryCompanyDashboard').then(m => ({ default: m.BeneficiaryCompanyDashboard })));
const ProjectSuccessIndicators = lazy(() => import('./pages/ProjectSuccessIndicators'));
const CompanyProfile = lazy(() => import('./pages/CompanyProfile').then(m => ({ default: m.CompanyProfile })));
const ProjectTracking = lazy(() => import('./pages/ProjectTracking'));
const InvestmentManagement = lazy(() => import('./pages/InvestmentManagement'));
const InvestmentPage = lazy(() => import('./pages/InvestmentPage'));
const InvestmentConfirmation = lazy(() => import('./pages/InvestmentConfirmation'));
const ProjectManagementPanel = lazy(() => import('./components/projects/ProjectManagementPanel').then(m => ({ default: m.ProjectManagementPanel })));

function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <SessionTimeoutProvider>
          <Suspense fallback={<LoadingSpinner />}>
          <Routes>
          {/* Public Routes - accessible to everyone, without the global layout */}
          <Route path="/" element={<PublicRoute><Landing /></PublicRoute>} />
          <Route path="/maintenance" element={<PublicRoute><Maintenance /></PublicRoute>} />
          
          {/* Routes with Layout */}
          <Route path="/*" element={
            <Layout>
              <RouteTransition>
                <Routes>
                {/* Guest Only Routes - redirect authenticated users */}
                <Route path="/login" element={<GuestOnlyRoute><Login /></GuestOnlyRoute>} />
                <Route path="/register" element={<GuestOnlyRoute><RegistrationTypeSelection /></GuestOnlyRoute>} />
                <Route path="/register/investor" element={<GuestOnlyRoute><InvestorCompanyRegistration /></GuestOnlyRoute>} />
                <Route path="/register/beneficiary" element={<GuestOnlyRoute><BeneficiaryCompanyRegistration /></GuestOnlyRoute>} />
                
                {/* Protected Routes - require authentication */}
                <Route path="/projects" element={<ProtectedRoute><ProjectsMarketplace /></ProtectedRoute>} />
                <Route path="/projects/:id" element={<ProtectedRoute><ProjectDetails /></ProtectedRoute>} />
                {/* Legacy edit route now points to management panel for backwards compatibility */}
                <Route path="/projects/:id/edit" element={<ProtectedRoute><ProjectManagementPanel /></ProtectedRoute>} />
                <Route path="/projects/:id/tracking" element={<ProtectedRoute><ProjectTracking /></ProtectedRoute>} />
                <Route path="/projects/:id/investments" element={<ProtectedRoute><InvestmentManagement /></ProtectedRoute>} />
                <Route path="/projects/:id/invest" element={<ProtectedRoute><InvestmentPage /></ProtectedRoute>} />
                <Route path="/projects/:id/investment-confirmation" element={<ProtectedRoute><InvestmentConfirmation /></ProtectedRoute>} />
                <Route path="/projects/:id/success-indicators" element={<ProtectedRoute><ProjectSuccessIndicators /></ProtectedRoute>} />
                <Route path="/projects/:id/management" element={<ProtectedRoute><ProjectManagementPanel /></ProtectedRoute>} />
                <Route path="/projects/:id/review" element={<ProtectedRoute><ProjectReview /></ProtectedRoute>} />
                <Route path="/project-registration" element={<ProtectedRoute><ProjectRegistration /></ProtectedRoute>} />
                <Route path="/project-registration/success" element={<ProtectedRoute><ProjectRegistrationSuccess /></ProtectedRoute>} />
                <Route path="/companies" element={<ProtectedRoute><CompaniesDirectory /></ProtectedRoute>} />
                {/* New explicit type-based route for public profiles */}
                <Route path="/companies/:type/:id" element={<ProtectedRoute><CompanyProfile /></ProtectedRoute>} />
                {/* Backward-compatibility fallback: if type omitted, CompanyProfile will resolve type via API */}
                <Route path="/companies/:id" element={<ProtectedRoute><CompanyProfile /></ProtectedRoute>} />
                <Route path="/my-drafts" element={<ProtectedRoute><MyDrafts /></ProtectedRoute>} />
                <Route path="/investor/dashboard" element={<ProtectedRoute><InvestorDashboard /></ProtectedRoute>} />
                <Route path="/beneficiary/dashboard" element={<ProtectedRoute><BeneficiaryCompanyDashboard /></ProtectedRoute>} />
                <Route path="/about" element={<ProtectedRoute><NotImplemented /></ProtectedRoute>} />
                <Route path="/invest" element={<ProtectedRoute><NotImplemented /></ProtectedRoute>} />
                <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
                <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
                <Route path="/moderation" element={<ProtectedRoute><ModerationDashboard /></ProtectedRoute>} />
                <Route path="/admin/dashboard" element={<AdminOnlyRoute><AdminDashboard /></AdminOnlyRoute>} />
                <Route path="/moderation/queue" element={<ProtectedRoute><ModerationQueue /></ProtectedRoute>} />
                </Routes>
              </RouteTransition>
            </Layout>
          } />
          </Routes>
          </Suspense>
        </SessionTimeoutProvider>
      </AuthProvider>
    </ToastProvider>
  );
}

export default App;