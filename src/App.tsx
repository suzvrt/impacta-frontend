import { Routes, Route } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import { LoadingSpinner } from './components/common/LoadingSpinner';
import { DefaultScrollRestoration } from './components/ui/ScrollRestoration';
import { Landing } from './pages/Landing';
import { GuestOnlyRoute } from './components/auth/GuestOnlyRoute';
import { AdminOnlyRoute } from './components/auth/AdminOnlyRoute';
import { ProtectedRoute } from './components/auth/ProtectedRoute';

// Lazy load heavy components
const ProjectRegistration = lazy(() => import('./pages/ProjectRegistration'));
const ProjectRegistrationSuccess = lazy(() => import('./pages/ProjectRegistrationSuccess').then(module => ({ default: module.ProjectRegistrationSuccess })));
const MyDrafts = lazy(() => import('./pages/MyDrafts'));
const ProjectsMarketplace = lazy(() => import('./pages/ProjectsMarketplace').then(module => ({ default: module.ProjectsMarketplace })));
const ProjectDetails = lazy(() => import('./pages/ProjectDetails').then(module => ({ default: module.ProjectDetails })));
const BeneficiaryCompanyRegistration = lazy(() => import('./pages/BeneficiaryCompanyRegistration').then(module => ({ default: module.BeneficiaryCompanyRegistration })));
const InvestorCompanyRegistration = lazy(() => import('./pages/InvestorCompanyRegistration').then(module => ({ default: module.InvestorCompanyRegistration })));
const InvestorDashboard = lazy(() => import('./pages/InvestorDashboard').then(module => ({ default: module.InvestorDashboard })));
const BeneficiaryCompanyDashboard = lazy(() => import('./pages/BeneficiaryCompanyDashboard').then(module => ({ default: module.BeneficiaryCompanyDashboard })));
const Login = lazy(() => import('./pages/Login').then(module => ({ default: module.Login })));
const Profile = lazy(() => import('./pages/Profile').then(module => ({ default: module.Profile })));
const Settings = lazy(() => import('./pages/Settings').then(module => ({ default: module.Settings })));
const CompanyProfile = lazy(() => import('./pages/CompanyProfile').then(module => ({ default: module.CompanyProfile })));
const CompaniesDirectory = lazy(() => import('./pages/CompaniesDirectory').then(module => ({ default: module.CompaniesDirectory })));
const NotImplemented = lazy(() => import('./pages/NotImplemented').then(module => ({ default: module.NotImplemented })));


// Moderation components (admin-only)
const ModerationDashboard = lazy(() => import('./pages/ModerationDashboard').then(module => ({ default: module.ModerationDashboard })));
const ModerationQueue = lazy(() => import('./pages/ModerationQueue').then(module => ({ default: module.ModerationQueue })));
const ProjectReview = lazy(() => import('./pages/ProjectReview').then(module => ({ default: module.ProjectReview })));




export const App = () => {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <DefaultScrollRestoration />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<GuestOnlyRoute><Login /></GuestOnlyRoute>} />
        <Route path="/register/beneficiary-company" element={<GuestOnlyRoute><BeneficiaryCompanyRegistration /></GuestOnlyRoute>} />
        <Route path="/register/investor-company" element={<GuestOnlyRoute><InvestorCompanyRegistration /></GuestOnlyRoute>} />
        <Route path="/projects" element={<ProjectsMarketplace />} />
        <Route path="/projects/:id" element={<ProjectDetails />} />
        <Route path="/projects/:id/edit" element={<ProtectedRoute><ProjectRegistration /></ProtectedRoute>} />
        <Route path="/projects/new" element={<ProtectedRoute><ProjectRegistration /></ProtectedRoute>} />
        <Route path="/projects/:id/success" element={<ProtectedRoute><ProjectRegistrationSuccess /></ProtectedRoute>} />
        <Route path="/companies" element={<CompaniesDirectory />} />
        <Route path="/companies/:type/:id" element={<CompanyProfile />} />
        <Route path="/project-registration" element={<ProtectedRoute><ProjectRegistration /></ProtectedRoute>} />
        <Route path="/my-drafts" element={<MyDrafts />} />
        <Route path="/investor/dashboard" element={<InvestorDashboard />} />
        <Route path="/beneficiary/dashboard" element={<BeneficiaryCompanyDashboard />} />
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
        
        {/* Admin-only moderation routes */}
        <Route path="/moderation" element={<AdminOnlyRoute><ModerationDashboard /></AdminOnlyRoute>} />
        <Route path="/moderation/dashboard" element={<AdminOnlyRoute><ModerationDashboard /></AdminOnlyRoute>} />
        <Route path="/moderation/queue" element={<AdminOnlyRoute><ModerationQueue /></AdminOnlyRoute>} />
        <Route path="/moderation/review/:id" element={<AdminOnlyRoute><ProjectReview /></AdminOnlyRoute>} />
        
        {/* Routes for missing/not-implemented pages */}
        <Route path="/my-projects" element={<ProtectedRoute><NotImplemented /></ProtectedRoute>} />
        <Route path="/admin/dashboard" element={<AdminOnlyRoute><NotImplemented /></AdminOnlyRoute>} />
        <Route path="/about" element={<NotImplemented />} />
        <Route path="/invest" element={<NotImplemented />} />
        <Route path="/moderation/analytics" element={<AdminOnlyRoute><NotImplemented /></AdminOnlyRoute>} />
        <Route path="/moderation/settings" element={<AdminOnlyRoute><NotImplemented /></AdminOnlyRoute>} />
      </Routes>
    </Suspense>
  );
};