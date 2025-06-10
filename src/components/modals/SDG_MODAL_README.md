# SDG Information Modal

## Overview

The SDG Information Modal provides detailed information about UN Sustainable Development Goals (SDGs) in a user-friendly, tabbed interface. This is a frontend-only implementation that leverages comprehensive SDG data stored locally.

## Features

### 📋 **Visão Geral (Overview)**
- Full SDG description and context
- Key indicators and metrics
- Relevant sectors and applications

### 🎯 **Metas (Targets)**
- Official UN targets for each SDG
- Numbered list with clear descriptions
- Context about Agenda 2030

### 🌍 **Contexto (Context)**
- Brazilian-specific context and statistics
- Global progress information
- Challenges and opportunities analysis

### 🔗 **SDGs Relacionados (Related SDGs)**
- Interconnected SDGs display
- Visual representation of relationships
- Guidance on integrated approaches

## Implementation

### Components Used
- `SDGInfoModal` - Main modal component
- `SDGIcon` - Official SDG icons
- `Button` - UI button component
- Data from `src/data/sdgDetails.ts`

### Integration Example

```tsx
import { useState } from 'react';
import { SDGInfoModal } from '../components/modals/SDGInfoModal';
import { SDGBadge } from '../components/sdg/SDGBadge';

const MyComponent = () => {
  const [selectedSDG, setSelectedSDG] = useState<number | null>(null);

  return (
    <>
      {/* Clickable SDG Badge */}
      <SDGBadge 
        sdg={3} 
        variant="combined" 
        size="lg" 
        onClick={() => setSelectedSDG(3)}
      />

      {/* Modal */}
      <SDGInfoModal
        isOpen={selectedSDG !== null}
        sdg={selectedSDG}
        onClose={() => setSelectedSDG(null)}
      />
    </>
  );
};
```

## Data Structure

The modal uses comprehensive SDG data from `src/data/sdgDetails.ts`:

```typescript
interface SDGDetail {
  number: number;
  title: string;
  description: string;
  fullDescription: string;
  targets: string[];
  keyIndicators: string[];
  relevantSectors: string[];
  brazilianContext: string;
  globalProgress: string;
  challenges: string[];
  opportunities: string[];
  relatedSDGs: number[];
}
```

## Current Integrations

### ✅ ProjectDetails Page
- Clickable SDG badges in project details
- Clickable SDG showcase component
- Full modal functionality

### ✅ SDGShowcase Component
- Supports `selectable` mode for modal integration
- Works with all variants (grid, list, compact)

### 🔄 Future Integrations
- Project cards (currently conflicts with Link wrapper)
- Investment cards
- Company profiles
- SDG selection forms

## Design Patterns

### Modal Structure
- **Header**: SDG icon, title, description, and tab navigation
- **Content**: Tabbed content with smooth transitions
- **Footer**: Source attribution and close button

### Responsive Design
- Mobile-first approach
- Adaptive layout for different screen sizes
- Touch-friendly interactions

### Accessibility
- Keyboard navigation support
- Screen reader friendly
- High contrast colors
- Focus management

## Benefits

### 🚀 **Performance**
- No API calls required
- Instant response
- Lightweight implementation

### 📚 **Educational Value**
- Comprehensive SDG information
- Brazilian context
- Interconnection awareness

### 🎨 **User Experience**
- Consistent with existing modal patterns
- Intuitive tabbed interface
- Beautiful visual design

### 🔧 **Maintainability**
- Frontend-only solution
- Easy to update content
- Follows existing patterns

## Future Enhancements

### Backend Integration (Optional)
- Platform-specific SDG statistics
- Project impact stories
- Dynamic content updates

### Additional Features
- SDG progress tracking
- Related projects display
- Social sharing capabilities
- Bookmark/favorite SDGs

## Technical Notes

- Uses React Portals for proper modal rendering
- Follows existing modal patterns from `ConsentModal`
- Leverages existing SDG component ecosystem
- TypeScript fully typed
- Responsive and accessible design 