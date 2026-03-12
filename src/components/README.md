# Components Organization

This directory implements a clear separation of concerns by organizing components into logical folders based on their responsibilities and domain.

## Directory Structure

### 🔐 `auth/`
**Authentication & Authorization Components**
- `LoginForm.tsx` - User login form component
- `GuestOnlyRoute.tsx` - Route protection for guest-only pages

### 🏢 `business/`
**Business Logic Components**
- `DraftManager.tsx` - Manages project drafts (CRUD operations, state management)
- `SuccessIndicatorsManager.tsx` - Complex business logic for success indicators management

### 🎨 `layout/`
**Layout & Navigation Components**
- `Layout.tsx` - Main application layout wrapper
- `Navbar.tsx` - Application navigation bar

### 🪟 `modals/`
**Modal & Dialog Components**
- `ConsentModal.tsx` - User consent modal dialog

### 📊 `projects/`
**Project-Related Components**
- `ProjectCard.tsx` - Project display card
- `OptimizedProjectImage.tsx` - Optimized project image component
- `ProjectImagePlaceholder.tsx` - Project image placeholder
- `ProjectStatsCard.tsx` - Project statistics display
- `IMAGE_PLACEHOLDERS_README.md` - Documentation for image placeholders

### 🎯 `sdg/`
**Sustainable Development Goals Components**
- `SDGBadge.tsx` - SDG badge display
- `SDGIcon.tsx` - SDG icon component
- `SDGShowcase.tsx` - SDG showcase display
- `SDG_README.md` - SDG implementation documentation

### 💰 `investments/`
**Investment-Related Components**
- `InvestmentCard.tsx` - Investment opportunity card
- `InvestorList.tsx` - List of investors

### 🔧 `common/`
**Common/Utility Components**
- `LoadingSpinner.tsx` - Loading indicator
- `SearchBar.tsx` - Search input component
- `FilterSelect.tsx` - Filter dropdown component
- `FilterAccordion.tsx` - Collapsible filter component
- `RandomCompanyRedirect.tsx` - Utility for random company navigation

### 📝 `forms/`
**Form Components**
- `BeneficiaryCompanyRegistrationForm.tsx` - Registration form for beneficiary companies
- `InvestorCompanyRegistrationForm.tsx` - Registration form for investor companies
- `project-registration/` - Standalone project registration step components (controlled form API: formData, errors, onInputChange). See "Project registration: two step sets" below.

### 📋 `project-form/`
**Project registration wizard (active flow)**
- Steps `Step0_CompanySelection` through `Step9_Video` used by the `/project-registration` page.
- Each step uses `useProjectFormStore()` and receives `onNext` / `onBack`. This is the single source of truth for the project registration wizard.
- Do not confuse with `forms/project-registration/` (different API and currently only used for preload; see below).

## Project registration: two step sets

| Location | Purpose | Used by |
|----------|--------|--------|
| **`project-form/`** (Step0–Step9) | Main wizard on `/project-registration`. Uses Zustand store, step validation, drafts. | `ProjectRegistration.tsx` only |
| **`forms/project-registration/`** (BasicInfoStep, BudgetStep, etc.) | Alternate step components with a controlled form API (formData, errors, getFieldProps). | Preloader only (DocumentStep, ImageUploadStep). Not used by any page route. |

**Recommendation:** Use and extend only **`project-form/`** for the project registration wizard. The preloader has been updated to preload `project-form` steps when relevant. If `forms/project-registration/` is not needed for another flow, consider deprecating or unifying it with `project-form/` in a future refactor.

### 🎨 `ui/`
**Base UI Components**
- Reusable UI primitives (Button, Input, Card, etc.)
- Design system components

## Benefits of This Organization

### 1. **Clear Separation of Concerns**
- Each directory has a single, well-defined responsibility
- Components are grouped by domain rather than technical implementation
- Easier to understand the purpose of each component

### 2. **Improved Maintainability**
- Related components are co-located
- Changes to business logic are isolated to specific directories
- Easier to find and modify components

### 3. **Better Scalability**
- New components can be easily categorized
- Teams can work on different domains without conflicts
- Clear boundaries between different parts of the application

### 4. **Enhanced Developer Experience**
- Intuitive file organization
- Clean imports using index files
- Self-documenting structure

## Usage

Import components using the organized structure:

```typescript
// Import from specific domains
import { LoginForm, GuestOnlyRoute } from '@/components/auth';
import { DraftManager } from '@/components/business';
import { ProjectCard } from '@/components/projects';
import { SDGBadge } from '@/components/sdg';

// Or import from the main index (re-exports everything)
import { LoginForm, DraftManager, ProjectCard } from '@/components';
```

## Guidelines for Adding New Components

1. **Identify the primary concern** of your component
2. **Place it in the appropriate directory** based on its main responsibility
3. **Update the directory's index.ts** to export the new component
4. **Follow the naming conventions** established in each directory
5. **Consider creating a new directory** if your component represents a new domain

## Component Responsibilities

- **auth/**: Authentication, authorization, user session management
- **business/**: Complex business logic, data management, workflows
- **layout/**: Application structure, navigation, page layouts
- **modals/**: Overlays, dialogs, popups
- **projects/**: Project-specific display and interaction
- **sdg/**: Sustainable Development Goals related functionality
- **investments/**: Investment and investor related functionality
- **common/**: Reusable utilities, shared functionality
- **forms/**: Data input, validation, submission
- **ui/**: Base design system components, primitives 