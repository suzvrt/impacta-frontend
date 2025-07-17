import { ComponentType, lazy } from 'react';

// Types for preloading system
export interface PreloadableComponent<T = any> {
  component: ComponentType<T>;
  preload: () => Promise<void>;
}

export interface PreloadConfig {
  strategy: 'immediate' | 'onInteraction' | 'onIdle' | 'onRouteChange' | 'roleBasedPreload';
  priority: 'high' | 'medium' | 'low';
  delay?: number;
}

export interface PreloadedComponents {
  [key: string]: PreloadableComponent<any>;
}

// Global preloaded components cache
const componentCache = new Map<string, any>();

// Create a preloadable component with lazy loading
export function createPreloadableComponent<T = any>(
  importFn: () => Promise<any>,
  componentName: string
): PreloadableComponent<T> {
  let componentPromise: Promise<any> | null = null;
  
  const preload = async () => {
    if (!componentPromise) {
      componentPromise = importFn();
    }
    
    try {
      const module = await componentPromise;
      componentCache.set(componentName, module);
      return module;
    } catch (error) {
      console.error(`Failed to preload component ${componentName}:`, error);
      componentPromise = null; // Reset to allow retry
      throw error;
    }
  };

  const component = lazy(() => {
    if (componentPromise) {
      return componentPromise;
    }
    componentPromise = importFn();
    return componentPromise;
  });

  return {
    component,
    preload,
  };
}

// Heavy components registry with simplified imports
export const heavyComponents = {
  // Tier 1: 60KB+ components
  ProjectRegistration: createPreloadableComponent(
    () => import('../pages/ProjectRegistration'),
    'ProjectRegistration'
  ),
  InvestorCompanyRegistrationForm: createPreloadableComponent(
    () => import('../components/forms/InvestorCompanyRegistrationForm').then(m => ({ default: m.InvestorCompanyRegistrationForm })),
    'InvestorCompanyRegistrationForm'
  ),

  // Tier 2: 25-40KB components
  ModerationQueue: createPreloadableComponent(
    () => import('../pages/ModerationQueue').then(m => ({ default: m.ModerationQueue })),
    'ModerationQueue'
  ),
  ProjectReview: createPreloadableComponent(
    () => import('../pages/ProjectReview').then(m => ({ default: m.ProjectReview })),
    'ProjectReview'
  ),
  Settings: createPreloadableComponent(
    () => import('../pages/Settings').then(m => ({ default: m.Settings })),
    'Settings'
  ),
  BeneficiaryCompanyRegistrationForm: createPreloadableComponent(
    () => import('../components/forms/BeneficiaryCompanyRegistrationForm').then(m => ({ default: m.BeneficiaryCompanyRegistrationForm })),
    'BeneficiaryCompanyRegistrationForm'
  ),

  // Tier 3: 15-25KB components
  ProjectDetails: createPreloadableComponent(
    () => import('../pages/ProjectDetails').then(m => ({ default: m.ProjectDetails })),
    'ProjectDetails'
  ),
  Profile: createPreloadableComponent(
    () => import('../pages/Profile').then(m => ({ default: m.Profile })),
    'Profile'
  ),
  CompanyProfile: createPreloadableComponent(
    () => import('../pages/CompanyProfile').then(m => ({ default: m.CompanyProfile })),
    'CompanyProfile'
  ),
  InvestorDashboard: createPreloadableComponent(
    () => import('../pages/InvestorDashboard').then(m => ({ default: m.InvestorDashboard })),
    'InvestorDashboard'
  ),
  BeneficiaryCompanyDashboard: createPreloadableComponent(
    () => import('../pages/BeneficiaryCompanyDashboard').then(m => ({ default: m.BeneficiaryCompanyDashboard })),
    'BeneficiaryCompanyDashboard'
  ),
  ModerationDashboard: createPreloadableComponent(
    () => import('../pages/ModerationDashboard').then(m => ({ default: m.ModerationDashboard })),
    'ModerationDashboard'
  ),

  // Component-level preloads
  DocumentStep: createPreloadableComponent(
    () => import('../components/forms/project-registration/DocumentStep').then(m => ({ default: m.DocumentStep })),
    'DocumentStep'
  ),
  ImageUploadStep: createPreloadableComponent(
    () => import('../components/forms/project-registration/ImageUploadStep').then(m => ({ default: m.ImageUploadStep })),
    'ImageUploadStep'
  ),

  // Additional components
  MyDrafts: createPreloadableComponent(
    () => import('../pages/MyDrafts'),
    'MyDrafts'
  ),
  CompaniesDirectory: createPreloadableComponent(
    () => import('../pages/CompaniesDirectory').then(m => ({ default: m.CompaniesDirectory })),
    'CompaniesDirectory'
  ),
  ProjectsMarketplace: createPreloadableComponent(
    () => import('../pages/ProjectsMarketplace').then(m => ({ default: m.ProjectsMarketplace })),
    'ProjectsMarketplace'
  ),
  ProjectSuccessIndicators: createPreloadableComponent(
    () => import('../pages/ProjectSuccessIndicators'),
    'ProjectSuccessIndicators'
  ),
};

// Preloading strategies with configurations
export const preloadStrategies: Record<string, PreloadConfig> = {
  immediate: { strategy: 'immediate', priority: 'high', delay: 0 },
  onInteraction: { strategy: 'onInteraction', priority: 'medium', delay: 100 },
  onIdle: { strategy: 'onIdle', priority: 'low', delay: 2000 },
  onRouteChange: { strategy: 'onRouteChange', priority: 'medium', delay: 500 },
  roleBasedPreload: { strategy: 'roleBasedPreload', priority: 'medium', delay: 1000 },
};

// Preload queue management
interface PreloadQueueItem {
  componentName: string;
  config: PreloadConfig;
  timestamp: number;
}

class PreloadQueue {
  private queue: PreloadQueueItem[] = [];
  private processing = false;
  private cache = new Set<string>();

  add(componentName: string, config: PreloadConfig) {
    if (this.cache.has(componentName)) {
      return; // Already processed or in queue
    }

    this.queue.push({
      componentName,
      config,
      timestamp: Date.now(),
    });

    this.cache.add(componentName);
    this.process();
  }

  private async process() {
    if (this.processing || this.queue.length === 0) {
      return;
    }

    this.processing = true;

    // Sort by priority and delay
    this.queue.sort((a, b) => {
      const priorityOrder = { high: 0, medium: 1, low: 2 };
      const priorityDiff = priorityOrder[a.config.priority] - priorityOrder[b.config.priority];
      if (priorityDiff !== 0) return priorityDiff;
      return a.timestamp - b.timestamp;
    });

    while (this.queue.length > 0) {
      const item = this.queue.shift()!;
      const component = heavyComponents[item.componentName as keyof typeof heavyComponents];

      if (component) {
        try {
          if (item.config.delay && item.config.delay > 0) {
            await new Promise(resolve => setTimeout(resolve, item.config.delay));
          }
          await component.preload();
        } catch (error) {
          console.error(`Failed to preload ${item.componentName}:`, error);
        }
      }
    }

    this.processing = false;
  }
}

export const preloadQueue = new PreloadQueue();

// Role-based preloading maps
export const roleBasedPreloads: Record<string, string[]> = {
  investor: ['ProjectsMarketplace', 'ProjectDetails', 'InvestorDashboard', 'CompaniesDirectory'],
  beneficiary: ['ProjectRegistration', 'BeneficiaryCompanyDashboard', 'ProjectDetails', 'MyDrafts'],
  moderator: ['ModerationDashboard', 'ModerationQueue', 'ProjectReview', 'ProjectDetails'],
  super_admin: ['ModerationDashboard', 'ModerationQueue', 'ProjectReview', 'Settings'],
  anonymous: ['InvestorCompanyRegistrationForm', 'BeneficiaryCompanyRegistrationForm'],
};

// Route-based preloading maps
export const routeBasedPreloads: Record<string, string[]> = {
  '/': ['ProjectsMarketplace', 'InvestorCompanyRegistrationForm'],
  '/projects': ['ProjectDetails', 'ProjectRegistration'],
  '/projects/register': ['DocumentStep', 'ImageUploadStep'],
  '/investor/dashboard': ['ProjectsMarketplace', 'ProjectDetails'],
  '/beneficiary/dashboard': ['ProjectRegistration', 'MyDrafts'],
  '/moderation': ['ModerationQueue', 'ProjectReview'],
  '/companies': ['CompanyProfile', 'ProjectDetails'],
};

// Preloading functions
export async function preloadComponent(componentName: string, config: PreloadConfig = preloadStrategies.onIdle): Promise<void> {
  preloadQueue.add(componentName, config);
}

export async function preloadComponentsForRole(role: string): Promise<void> {
  const components = roleBasedPreloads[role] || [];
  components.forEach(componentName => {
    preloadComponent(componentName, preloadStrategies.roleBasedPreload);
  });
}

export async function preloadComponentsForRoute(route: string): Promise<void> {
  const components = routeBasedPreloads[route] || [];
  components.forEach(componentName => {
    preloadComponent(componentName, preloadStrategies.onRouteChange);
  });
}

export async function initializeCommonPreloads(): Promise<void> {
  // Preload common components immediately
  const commonComponents = ['ProjectsMarketplace', 'ProjectDetails'];
  commonComponents.forEach(componentName => {
    preloadComponent(componentName, preloadStrategies.immediate);
  });
}

// Performance monitoring
interface PreloadMetrics {
  componentName: string;
  loadTime: number;
  success: boolean;
  timestamp: number;
}

const preloadMetrics: PreloadMetrics[] = [];

export function getPreloadMetrics(): PreloadMetrics[] {
  return [...preloadMetrics];
}

export function logPreloadMetric(componentName: string, loadTime: number, success: boolean): void {
  preloadMetrics.push({
    componentName,
    loadTime,
    success,
    timestamp: Date.now(),
  });

  // Keep only last 100 metrics
  if (preloadMetrics.length > 100) {
    preloadMetrics.shift();
  }
} 