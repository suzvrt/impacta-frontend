# SDG Components Documentation

This document provides comprehensive information about the Sustainable Development Goals (SDG) components implemented in the É Divino platform.

## Overview

The SDG component system provides a complete solution for displaying and interacting with UN Sustainable Development Goals icons and information. It includes three main components and utility functions.

## Components

### 1. SDGIcon
Basic icon component for displaying individual SDG icons.

```tsx
import { SDGIcon } from './SDGIcon';

// Basic usage
<SDGIcon sdg={3} size="md" />

// With click handler
<SDGIcon 
  sdg={6} 
  size="lg" 
  onClick={() => console.log('SDG 6 clicked')} 
/>
```

**Props:**
- `sdg: number` - SDG number (1-17)
- `size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'` - Icon size
- `className?: string` - Additional CSS classes
- `showTooltip?: boolean` - Show hover tooltip (default: true)
- `onClick?: () => void` - Click handler

### 2. SDGBadge
Badge component with SDG icon, text, or combination.

```tsx
import { SDGBadge } from './SDGBadge';

// Icon + text (default)
<SDGBadge sdg={13} variant="combined" size="md" />

// Icon only
<SDGBadge sdg={7} variant="icon" size="sm" />

// Text only
<SDGBadge sdg={4} variant="badge" size="lg" />
```

**Props:**
- `sdg: number` - SDG number (1-17)
- `size?: 'sm' | 'md' | 'lg'` - Badge size
- `variant?: 'icon' | 'badge' | 'combined'` - Display variant
- `className?: string` - Additional CSS classes
- `onClick?: () => void` - Click handler

### 3. SDGShowcase
Comprehensive component for displaying multiple SDGs with various layouts.

```tsx
import { SDGShowcase } from './SDGShowcase';

// Grid layout with selection
<SDGShowcase
  variant="grid"
  selectable={true}
  selectedSdgs={[3, 6, 13]}
  onSdgToggle={(sdg) => handleSdgSelection(sdg)}
/>

// Compact display
<SDGShowcase variant="compact" />

// List view
<SDGShowcase variant="list" size="sm" />
```

**Props:**
- `title?: string` - Component title
- `variant?: 'grid' | 'list' | 'compact'` - Layout variant
- `selectable?: boolean` - Allow SDG selection
- `selectedSdgs?: number[]` - Currently selected SDGs
- `onSdgToggle?: (sdg: number) => void` - Selection handler
- `size?: 'sm' | 'md' | 'lg'` - SDG size
- `className?: string` - Additional CSS classes

## Image Assets

### Current Status
- **Total Icons:** 18 (SDG 1-17 + one extra)
- **Total Size:** ~1.4MB
- **Format:** PNG with transparency
- **Quality:** High-resolution, official UN colors

### File Analysis
| SDG | File Size | Status | Notes |
|-----|-----------|---------|-------|
| 1 | 86KB | ✅ Good | Optimized for quality |
| 2 | 19KB | ✅ Excellent | Very optimized |
| 3 | 25KB | ✅ Excellent | Very optimized |
| 4 | 73KB | ✅ Good | Optimized for quality |
| 5 | 63KB | ✅ Good | Optimized for quality |
| 6 | 83KB | ✅ Good | Optimized for quality |
| 7 | 29KB | ✅ Excellent | Very optimized |
| 8 | 24KB | ✅ Excellent | Very optimized |
| 9 | 33KB | ✅ Excellent | Very optimized |
| 10 | 34KB | ✅ Excellent | Very optimized |
| 11 | 80KB | ✅ Good | Optimized for quality |
| 12 | 35KB | ✅ Excellent | Very optimized |
| 13 | 103KB | ⚠️ Acceptable | Could be optimized |
| 14 | 89KB | ✅ Good | Optimized for quality |
| 15 | 63KB | ✅ Good | Optimized for quality |
| 16 | 140KB | ⚠️ Large | Consider optimization |
| 17 | 133KB | ⚠️ Large | Consider optimization |

## Performance Optimization

### Current Optimizations
1. **Lazy Loading:** Images load only when needed
2. **Individual Imports:** Each icon is imported separately for tree-shaking
3. **Efficient Caching:** Vite handles asset optimization and caching
4. **Responsive Sizing:** Multiple size options to use appropriate resolution

### Recommendations

#### For Production:
1. **Optimize Large Images:**
   - SDG 16 (140KB) and 17 (133KB) could be compressed
   - Target: <100KB per image
   - Tools: TinyPNG, ImageOptim, or similar

2. **Consider WebP Format:**
   - 25-35% better compression than PNG
   - Maintain PNG as fallback for older browsers

3. **Implement Critical SDG Preloading:**
   ```tsx
   import { preloadCriticalSDGs } from '../utils/imageOptimization';
   
   // Preload most commonly used SDGs
   useEffect(() => {
     preloadCriticalSDGs([3, 4, 6, 7, 13, 15]); // Based on analytics
   }, []);
   ```

#### For Development:
- Current setup is excellent for development
- No additional optimization needed

## Usage Examples

### In Project Cards
```tsx
// Display first 3 SDGs with overflow indicator
<div className="flex flex-wrap gap-2">
  {project.sdgs.slice(0, 3).map((sdg) => (
    <SDGBadge key={sdg} sdg={Number(sdg)} variant="combined" size="sm" />
  ))}
  {project.sdgs.length > 3 && (
    <Badge variant="secondary" size="sm">
      +{project.sdgs.length - 3} mais
    </Badge>
  )}
</div>
```

### In Project Details
```tsx
// Enhanced SDG display with context
<Card>
  <h3>Objetivos de Desenvolvimento Sustentável</h3>
  <div className="flex flex-wrap gap-3 mb-6">
    {project.sdgs.map((sdg) => (
      <SDGBadge key={sdg} sdg={Number(sdg)} variant="combined" size="lg" />
    ))}
  </div>
  <SDGShowcase
    variant="compact"
    selectedSdgs={project.sdgs.map(Number)}
  />
</Card>
```

### In Forms (Selection)
```tsx
const [selectedSdgs, setSelectedSdgs] = useState<number[]>([]);

const handleSdgToggle = (sdg: number) => {
  setSelectedSdgs(prev => 
    prev.includes(sdg) 
      ? prev.filter(s => s !== sdg)
      : [...prev, sdg]
  );
};

<SDGShowcase
  variant="grid"
  selectable={true}
  selectedSdgs={selectedSdgs}
  onSdgToggle={handleSdgToggle}
  title="Selecione os ODSs do seu projeto"
/>
```

## Accessibility

### Features Implemented:
- **Alt Text:** Descriptive alt text for all images
- **Tooltips:** Hover information with SDG names
- **Keyboard Navigation:** All interactive elements are keyboard accessible
- **Screen Reader Support:** Proper ARIA labels and descriptions
- **Color Contrast:** High contrast for text over colored backgrounds

### Best Practices:
- Always provide meaningful alt text
- Use semantic HTML elements
- Ensure sufficient color contrast
- Test with screen readers

## Browser Support

- **Modern Browsers:** Full support (Chrome, Firefox, Safari, Edge)
- **Legacy Browsers:** PNG format ensures maximum compatibility
- **Mobile:** Responsive design works across all screen sizes

## Future Enhancements

1. **Animation Support:** Add subtle hover animations
2. **Dark Mode:** Adapt colors for dark theme support
3. **Internationalization:** Support for multiple languages
4. **Advanced Filtering:** Filter SDGs by categories or themes
5. **Analytics Integration:** Track SDG interaction patterns

## Testing

### Manual Testing Checklist:
- [ ] All 17 SDG icons display correctly
- [ ] Different sizes render properly
- [ ] Tooltips show correct information
- [ ] Click handlers work as expected
- [ ] Responsive design works on mobile
- [ ] Accessibility features function properly

### Performance Testing:
```tsx
import { measureImageLoadTime } from '../utils/imageOptimization';

// Measure load time for specific SDG
const loadTime = await measureImageLoadTime('/src/assets/sdg_icons/TGG_Icon_Color_03.png');
console.log(`SDG 3 loaded in ${loadTime}ms`);
```

## Troubleshooting

### Common Issues:
1. **Images not loading:** Check import paths in SDGIcon.tsx
2. **Build errors:** Ensure all PNG files are in src/assets/sdg_icons/
3. **Performance issues:** Consider optimizing larger image files
4. **Type errors:** Verify SDG numbers are between 1-17

### Debug Tools:
```tsx
import { SDG_IMAGE_ANALYSIS, getOptimizationRecommendations } from '../utils/imageOptimization';

// Check image analysis
console.log('SDG Image Analysis:', SDG_IMAGE_ANALYSIS);

// Get optimization recommendations
const recommendations = getOptimizationRecommendations();
console.log('Optimization Recommendations:', recommendations);
```

## Contributing

When adding new SDG-related features:

1. Follow the existing component patterns
2. Maintain accessibility standards
3. Update this documentation
4. Test across different screen sizes
5. Consider performance implications

---

For questions or issues with the SDG components, please refer to this documentation or contact the development team. 