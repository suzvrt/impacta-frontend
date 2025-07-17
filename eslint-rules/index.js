/**
 * É Divino Design System ESLint Rules
 * 
 * Custom ESLint rules for enforcing design system usage
 * and maintaining consistency across the É Divino platform.
 */

import noHardcodedStyles from './no-hardcoded-styles.js';
import preferDesignSystem from './prefer-design-system.js';

export default {
  rules: {
    'no-hardcoded-styles': noHardcodedStyles,
    'prefer-design-system': preferDesignSystem
  }
}; 