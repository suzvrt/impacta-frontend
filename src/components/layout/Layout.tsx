import type { ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { Navbar } from "./Navbar";
import { ScrollToTopButton } from "../common/ScrollToTop";
import { Footer } from "./Footer";
import { useScrollbarStability } from "../../hooks/useScrollbarStability";

type Props = {
  children: ReactNode;
};

export const Layout = ({ children }: Props) => {
  // Ensure scrollbar stability to prevent layout shift
  useScrollbarStability();
  
  // Check if we're on the login page
  const location = useLocation();
  const isLoginPage = location.pathname === '/login';

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50/30 flex flex-col">
      {/* Background Pattern */}
      <div className="fixed inset-0 z-0 opacity-[0.015] pointer-events-none">
        <div className="absolute inset-0" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%234338ca' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }} />
      </div>

      {/* Login-specific background animations */}
      {isLoginPage && (
        <div className="fixed inset-0 pointer-events-none z-[-1]">
          <div className="absolute top-1/4 -right-32 w-96 h-96 bg-impacta-500/10 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
          <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob" style={{animationDelay: '2s'}}></div>
          <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-impacta-500/5 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob" style={{animationDelay: '4s'}}></div>
        </div>
      )}

      {/* Navbar - fixed positioning, no wrapper needed */}
      <Navbar />
      
      {/* Main Content - flex-1 makes it grow to fill available space */}
      <main className="w-full box-border flex-1 relative z-10 pt-20 sm:pt-24 pb-10 sm:pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="relative">
          {children}
        </div>
      </main>

      {/* Gradient Orbs (decorative) */}
      <div className="fixed top-1/4 -left-48 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-[0.15] animate-blob pointer-events-none z-0" />
      <div className="fixed top-1/3 -right-48 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-[0.15] animate-blob animation-delay-2000 pointer-events-none z-0" />
      <div className="fixed -bottom-32 left-1/2 transform -translate-x-1/2 w-96 h-96 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-[0.15] animate-blob animation-delay-4000 pointer-events-none z-0" />
      
      {/* Scroll to Top Button */}
      <ScrollToTopButton />

      {/* Global Footer - mt-auto pushes it to bottom when content is short */}
      <div className="mt-auto relative z-10">
        <Footer />
      </div>
    </div>
  );
}; 